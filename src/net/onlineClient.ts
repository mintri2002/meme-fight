import type { FighterId, SimSnapshot, StageId } from '../data/types.ts';
import { t, type Lang } from '../i18n/translations.ts';

export type OnlineRole = 'host' | 'guest';

export interface OnlineLobbyState {
  roomCode: string;
  role: OnlineRole;
  connected: boolean;
  opponentConnected: boolean;
  fighters: [FighterId, FighterId];
  ready: [boolean, boolean];
  stageId: StageId;
  pingMs: number;
  statusText: string;
}

export interface OnlineCallbacks {
  getLang?: () => Lang;
  onLobbyUpdate: (lobby: OnlineLobbyState) => void;
  onMatchStart: (lobby: OnlineLobbyState) => void;
  onRemoteInput: (tick: number, bits: number) => void;
  onSnapshot: (snap: SimSnapshot) => void;
  onOpponentLeft: () => void;
  onError: (msg: string) => void;
}

export function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 5; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export class OnlineClient {
  private ws: WebSocket | null = null;
  private cb: OnlineCallbacks;
  private pingTimer: number | null = null;
  private lastPingSent = 0;

  private lang(): Lang {
    return this.cb.getLang?.() ?? 'vi';
  }

  public lobby: OnlineLobbyState = {
    roomCode: '',
    role: 'host',
    connected: false,
    opponentConnected: false,
    fighters: ['nooby', 'chad_x'],
    ready: [false, false],
    stageId: 'skill_issue_dojo',
    pingMs: 0,
    statusText: t('vi', 'olDisconnected'),
  };

  constructor(cb: OnlineCallbacks) {
    this.cb = cb;
  }

  public connect(serverUrl: string, roomCode: string, action: 'create' | 'join'): void {
    this.disconnect();
    const cleanBase = serverUrl.trim().replace(/\/+$/, '');
    const wsBase = cleanBase.startsWith('http://')
      ? cleanBase.replace('http://', 'ws://')
      : cleanBase.startsWith('https://')
        ? cleanBase.replace('https://', 'wss://')
        : cleanBase;
    const code = roomCode.trim().toUpperCase();
    const url = `${wsBase}/ws?room=${encodeURIComponent(code)}&action=${action}`;

    this.lobby = {
      ...this.lobby,
      roomCode: code,
      role: action === 'create' ? 'host' : 'guest',
      connected: false,
      opponentConnected: false,
      ready: [false, false],
      statusText: t(this.lang(), 'olConnecting'),
    };
    this.cb.onLobbyUpdate({ ...this.lobby });

    try {
      const ws = new WebSocket(url);
      this.ws = ws;

      ws.onopen = () => {
        this.lobby.connected = true;
        this.lobby.statusText =
          action === 'create'
            ? t(this.lang(), 'olCreatedWait', { code })
            : t(this.lang(), 'olJoining', { code });
        this.cb.onLobbyUpdate({ ...this.lobby });
        this.startPingLoop();
      };

      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(String(ev.data)) as Record<string, unknown>;
          this.handleMessage(msg);
        } catch {
          // Ignore malformed packet
        }
      };

      ws.onerror = () => {
        this.cb.onError(t(this.lang(), 'olErrServer'));
      };

      ws.onclose = () => {
        this.stopPingLoop();
        this.lobby.connected = false;
        this.lobby.opponentConnected = false;
        this.lobby.statusText = t(this.lang(), 'olClosed');
        this.cb.onLobbyUpdate({ ...this.lobby });
      };
    } catch {
      this.cb.onError(t(this.lang(), 'olErrUrl'));
    }
  }

  private handleMessage(msg: Record<string, unknown>): void {
    switch (msg.type) {
      case 'joined':
        this.lobby.role = msg.role === 'guest' ? 'guest' : 'host';
        this.lobby.opponentConnected = Boolean(msg.opponentConnected);
        if (Array.isArray(msg.fighters)) this.lobby.fighters = msg.fighters as [FighterId, FighterId];
        if (Array.isArray(msg.ready)) this.lobby.ready = msg.ready as [boolean, boolean];
        if (typeof msg.stageId === 'string') this.lobby.stageId = msg.stageId as StageId;
        this.lobby.statusText = this.lobby.opponentConnected
          ? t(this.lang(), 'olPeerInLobby')
          : t(this.lang(), 'olWaitCode', { code: this.lobby.roomCode });
        this.cb.onLobbyUpdate({ ...this.lobby });
        break;
      case 'peer_joined':
        this.lobby.opponentConnected = true;
        this.lobby.statusText = t(this.lang(), 'olPeerJoined');
        this.cb.onLobbyUpdate({ ...this.lobby });
        break;
      case 'peer_left':
        this.lobby.opponentConnected = false;
        this.lobby.ready = [false, false];
        this.lobby.statusText = t(this.lang(), 'olPeerLeft');
        this.cb.onLobbyUpdate({ ...this.lobby });
        this.cb.onOpponentLeft();
        break;
      case 'lobby_state':
        if (Array.isArray(msg.fighters)) this.lobby.fighters = msg.fighters as [FighterId, FighterId];
        if (Array.isArray(msg.ready)) this.lobby.ready = msg.ready as [boolean, boolean];
        if (typeof msg.stageId === 'string') this.lobby.stageId = msg.stageId as StageId;
        this.cb.onLobbyUpdate({ ...this.lobby });
        break;
      case 'start_match':
        if (Array.isArray(msg.fighters)) this.lobby.fighters = msg.fighters as [FighterId, FighterId];
        if (typeof msg.stageId === 'string') this.lobby.stageId = msg.stageId as StageId;
        this.cb.onMatchStart({ ...this.lobby });
        break;
      case 'input':
        this.cb.onRemoteInput(Number(msg.tick || 0), Number(msg.bits || 0));
        break;
      case 'snapshot':
        if (msg.data) this.cb.onSnapshot(msg.data as SimSnapshot);
        break;
      case 'pong':
        this.lobby.pingMs = Math.max(1, Math.round(performance.now() - this.lastPingSent));
        this.cb.onLobbyUpdate({ ...this.lobby });
        break;
      case 'error':
        this.cb.onError(String(msg.message || 'Lỗi phòng online'));
        break;
    }
  }

  public sendSelect(fighterId: FighterId, stageId?: StageId): void {
    this.send({ type: 'select', fighterId, stageId });
  }

  public sendReady(ready: boolean): void {
    this.send({ type: 'ready', ready });
  }

  public sendRematch(): void {
    this.send({ type: 'rematch' });
  }

  public sendInput(tick: number, bits: number): void {
    this.send({ type: 'input', tick, bits });
  }

  public sendSnapshot(data: SimSnapshot): void {
    this.send({ type: 'snapshot', data });
  }

  private send(payload: unknown): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(payload));
    }
  }

  private startPingLoop(): void {
    this.stopPingLoop();
    this.pingTimer = window.setInterval(() => {
      this.lastPingSent = performance.now();
      this.send({ type: 'ping' });
    }, 2000);
  }

  private stopPingLoop(): void {
    if (this.pingTimer !== null) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  public disconnect(): void {
    this.stopPingLoop();
    if (this.ws) {
      this.ws.onclose = null;
      this.ws.close();
      this.ws = null;
    }
    this.lobby.connected = false;
    this.lobby.opponentConnected = false;
  }
}
