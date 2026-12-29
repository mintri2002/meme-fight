interface Env {
  FIGHT_ROOMS: DurableObjectNamespace;
}

interface SlotMeta {
  ws: WebSocket;
  slot: 0 | 1;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    if (url.pathname === '/health') {
      return new Response(JSON.stringify({ ok: true, service: 'meme-fight-online' }), {
        headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
      });
    }

    if (url.pathname === '/ws') {
      const room = (url.searchParams.get('room') || '').trim().toUpperCase();
      if (!room || room.length < 3 || room.length > 8) {
        return new Response('Invalid room code', { status: 400, headers: CORS_HEADERS });
      }
      const id = env.FIGHT_ROOMS.idFromName(room);
      const stub = env.FIGHT_ROOMS.get(id);
      return stub.fetch(request);
    }

    return new Response('Meme Fight Online Server OK', { headers: CORS_HEADERS });
  },
};

export class FightRoom implements DurableObject {
  private clients: SlotMeta[] = [];
  private fighters: [string, string] = ['nooby', 'chad_x'];
  private ready: [boolean, boolean] = [false, false];
  private stageId = 'skill_issue_dojo';

  constructor(_state: DurableObjectState, _env: Env) {}

  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Expected WebSocket', { status: 426 });
    }

    const url = new URL(request.url);
    const action = url.searchParams.get('action') || 'join';

    // Determine free slot
    const usedSlots = new Set(this.clients.map((c) => c.slot));
    let slot: 0 | 1 | null = null;
    if (action === 'create' && !usedSlots.has(0)) slot = 0;
    else if (!usedSlots.has(0)) slot = 0;
    else if (!usedSlots.has(1)) slot = 1;

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair) as [WebSocket, WebSocket];
    server.accept();

    if (slot === null) {
      server.send(JSON.stringify({ type: 'error', message: 'Phòng đã đầy (2/2)!' }));
      server.close(1008, 'Room full');
      return new Response(null, { status: 101, webSocket: client });
    }

    const meta: SlotMeta = { ws: server, slot };
    this.clients.push(meta);

    const opponentConnected = this.clients.length === 2;
    server.send(
      JSON.stringify({
        type: 'joined',
        role: slot === 0 ? 'host' : 'guest',
        opponentConnected,
        fighters: this.fighters,
        ready: this.ready,
        stageId: this.stageId,
      })
    );

    this.broadcastExcept(slot, { type: 'peer_joined' });

    server.addEventListener('message', (ev) => {
      try {
        const msg = JSON.parse(String(ev.data)) as Record<string, unknown>;
        this.handleMessage(slot!, msg);
      } catch {
        // Ignore malformed packets
      }
    });

    const cleanup = () => {
      this.clients = this.clients.filter((c) => c.ws !== server);
      this.ready = [false, false];
      this.broadcastExcept(slot!, { type: 'peer_left' });
    };
    server.addEventListener('close', cleanup);
    server.addEventListener('error', cleanup);

    return new Response(null, { status: 101, webSocket: client });
  }

  private handleMessage(slot: 0 | 1, msg: Record<string, unknown>): void {
    switch (msg.type) {
      case 'ping':
        this.sendTo(slot, { type: 'pong' });
        break;
      case 'select':
        if (typeof msg.fighterId === 'string') {
          this.fighters[slot] = msg.fighterId;
        }
        if (slot === 0 && typeof msg.stageId === 'string') {
          this.stageId = msg.stageId;
        }
        this.ready[slot] = false;
        this.broadcastAll({
          type: 'lobby_state',
          fighters: this.fighters,
          ready: this.ready,
          stageId: this.stageId,
        });
        break;
      case 'ready':
        this.ready[slot] = Boolean(msg.ready);
        this.broadcastAll({
          type: 'lobby_state',
          fighters: this.fighters,
          ready: this.ready,
          stageId: this.stageId,
        });
        if (this.clients.length === 2 && this.ready[0] && this.ready[1]) {
          this.ready = [false, false];
          this.broadcastAll({
            type: 'start_match',
            fighters: this.fighters,
            stageId: this.stageId,
          });
        }
        break;
      case 'rematch':
        this.ready[slot] = true;
        if (this.clients.length === 2 && this.ready[0] && this.ready[1]) {
          this.ready = [false, false];
          this.broadcastAll({
            type: 'start_match',
            fighters: this.fighters,
            stageId: this.stageId,
          });
        }
        break;
      case 'input':
        this.broadcastExcept(slot, {
          type: 'input',
          tick: msg.tick,
          bits: msg.bits,
        });
        break;
      case 'snapshot':
        if (slot === 0) {
          this.broadcastExcept(0, {
            type: 'snapshot',
            data: msg.data,
          });
        }
        break;
    }
  }

  private sendTo(slot: 0 | 1, payload: unknown): void {
    const c = this.clients.find((m) => m.slot === slot);
    if (c && c.ws.readyState === WebSocket.OPEN) {
      c.ws.send(JSON.stringify(payload));
    }
  }

  private broadcastExcept(skipSlot: 0 | 1, payload: unknown): void {
    const raw = JSON.stringify(payload);
    for (const c of this.clients) {
      if (c.slot !== skipSlot && c.ws.readyState === WebSocket.OPEN) {
        c.ws.send(raw);
      }
    }
  }

  private broadcastAll(payload: unknown): void {
    const raw = JSON.stringify(payload);
    for (const c of this.clients) {
      if (c.ws.readyState === WebSocket.OPEN) {
        c.ws.send(raw);
      }
    }
  }
}
