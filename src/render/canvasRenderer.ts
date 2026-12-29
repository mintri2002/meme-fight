import { FIGHTERS } from '../data/fighters.ts';
import { ARENA_HEIGHT, ARENA_WIDTH, FLOOR_Y, type SkeletonPose, type Vec2, type VfxEvent } from '../data/types.ts';
import type { FightEngine } from '../sim/engine.ts';
import { renderFighter } from './characterRenderer.ts';
import { renderStage, renderStageForeground } from './stageRenderer.ts';
import { VfxSystem } from './vfxRenderer.ts';

function blendVec(a: Vec2, b: Vec2, t: number): Vec2 {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function blendPose(prev: SkeletonPose, target: SkeletonPose, t: number): SkeletonPose {
  return {
    pelvis: blendVec(prev.pelvis, target.pelvis, t),
    torso: blendVec(prev.torso, target.torso, t),
    head: blendVec(prev.head, target.head, t),
    shoulderL: blendVec(prev.shoulderL, target.shoulderL, t),
    elbowL: blendVec(prev.elbowL, target.elbowL, t),
    handL: blendVec(prev.handL, target.handL, t),
    shoulderR: blendVec(prev.shoulderR, target.shoulderR, t),
    elbowR: blendVec(prev.elbowR, target.elbowR, t),
    handR: blendVec(prev.handR, target.handR, t),
    hipL: blendVec(prev.hipL, target.hipL, t),
    kneeL: blendVec(prev.kneeL, target.kneeL, t),
    footL: blendVec(prev.footL, target.footL, t),
    hipR: blendVec(prev.hipR, target.hipR, t),
    kneeR: blendVec(prev.kneeR, target.kneeR, t),
    footR: blendVec(prev.footR, target.footR, t),
    weaponBase: blendVec(prev.weaponBase, target.weaponBase, t),
    weaponTip: blendVec(prev.weaponTip, target.weaponTip, t),
    offhandBase: blendVec(prev.offhandBase, target.offhandBase, t),
    offhandTip: blendVec(prev.offhandTip, target.offhandTip, t),
    bodyAngle: prev.bodyAngle + (target.bodyAngle - prev.bodyAngle) * t,
    headAngle: prev.headAngle + (target.headAngle - prev.headAngle) * t,
    weaponAngle: prev.weaponAngle + (target.weaponAngle - prev.weaponAngle) * t,
    offhandAngle: prev.offhandAngle + (target.offhandAngle - prev.offhandAngle) * t,
    scale: prev.scale + (target.scale - prev.scale) * t,
  };
}

export class CanvasRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  public vfx = new VfxSystem();
  private camX = ARENA_WIDTH * 0.5;
  private camZoom = 1.0;
  private time = 0;
  private smoothPoses: [SkeletonPose | null, SkeletonPose | null] = [null, null];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas not supported');
    this.ctx = ctx;
    this.resize();
  }

  public resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }

  public processEvents(events: VfxEvent[]): void {
    for (const ev of events) {
      switch (ev.type) {
        case 'hit':
          this.vfx.spawnBurst(ev.x, ev.y, ev.color ?? '#FFE047', ev.heavy);
          if (ev.text) this.vfx.spawnText(ev.x, ev.y - 40, ev.text, ev.color ?? '#FFE047', ev.heavy ? 1.24 : 0.98);
          break;
        case 'bonk':
          this.vfx.spawnBurst(ev.x, ev.y, '#FBBF24', true);
          this.vfx.spawnText(ev.x, ev.y - 48, 'BONK!', '#FFE047', 1.48);
          break;
        case 'crit':
          this.vfx.spawnBurst(ev.x, ev.y, '#FF4D6D', true);
          this.vfx.spawnText(ev.x, ev.y - 50, 'CRIT!', '#FF4D6D', 1.42);
          break;
        case 'block':
          this.vfx.spawnBurst(ev.x, ev.y, '#38BDF8', false, true);
          this.vfx.spawnText(ev.x, ev.y - 28, 'BLOCK', '#7DD3FC', 0.85, false);
          break;
        case 'guard_break':
          this.vfx.spawnBurst(ev.x, ev.y, '#38BDF8', true);
          this.vfx.spawnText(ev.x, ev.y - 52, 'GUARD BREAK!', '#38BDF8', 1.38);
          break;
        case 'throw':
          this.vfx.spawnBurst(ev.x, ev.y, '#FF4D6D', true);
          this.vfx.spawnDust(ev.x, FLOOR_Y, 8);
          this.vfx.spawnText(ev.x, ev.y - 48, ev.text ?? 'SLAM!', '#FF4D6D', 1.32);
          break;
        case 'roll':
          this.vfx.spawnDust(ev.x, FLOOR_Y, 5);
          break;
        case 'super_dash':
          this.vfx.spawnBurst(ev.x, ev.y, ev.color ?? '#22D3EE', false, true);
          this.vfx.spawnDust(ev.x, FLOOR_Y, 6);
          break;
        case 'vanish':
          this.vfx.spawnBurst(ev.x, ev.y, '#FFFFFF', true);
          this.vfx.spawnSparks(ev.x, ev.y, '#22D3EE', 14, 14);
          break;
        case 'wall_bounce':
          this.vfx.spawnBurst(ev.x, ev.y, '#22D3EE', true);
          this.vfx.spawnText(ev.x, ev.y - 44, ev.text ?? 'WALL BOUNCE!', '#22D3EE', 1.28);
          break;
        case 'charge_pulse':
          this.vfx.spawnSparks(ev.x, ev.y, ev.color ?? '#FFE047', 6, 6);
          break;
        case 'lv1_super':
          this.vfx.spawnBurst(ev.x, ev.y + 40, ev.color ?? '#22D3EE', true);
          this.vfx.spawnText(ev.x, ev.y - 20, ev.text ?? 'SUPER!', ev.color ?? '#FFE047', 1.5);
          this.vfx.screenFlash = 0.35;
          this.vfx.impactFrames = 2;
          break;
        case 'comic_text':
        case 'round_start':
        case 'ko':
          this.vfx.spawnText(ev.x, ev.y, ev.text ?? '', ev.color ?? '#FFE047', ev.scale ?? 1.55);
          if (ev.type === 'ko') {
            this.vfx.screenFlash = 0.58;
            this.vfx.impactFrames = 4;
            this.vfx.spawnDust(ev.x, FLOOR_Y, 10);
          }
          break;
        case 'ult_start':
          if (ev.fighterId && ev.text) {
            this.vfx.triggerUltCutin(ev.fighterId, ev.text, ev.color ?? '#FF4D6D');
          }
          break;
        default:
          break;
      }
    }
  }

  public render(engine: FightEngine, dt: number): void {
    this.time += dt;
    this.vfx.update();

    const cw = this.canvas.width;
    const ch = this.canvas.height;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, cw, ch);

    // Smooth dynamic tracking camera with zoom boost on KO slow-mo
    const f0 = engine.fighters[0];
    const f1 = engine.fighters[1];
    const midX = (f0.x + f1.x) * 0.5;
    const dist = Math.abs(f1.x - f0.x);
    let targetZoom = Math.max(0.92, Math.min(1.18, 1.25 - dist / 1620));
    if (engine.slowMoFrames > 0 || engine.phase === 'ult_cutin') {
      targetZoom += 0.1;
    }

    this.camX += (midX - this.camX) * 0.11;
    this.camZoom += (targetZoom - this.camZoom) * 0.09;

    const shakeX = (Math.random() - 0.5) * engine.shakeIntensity * 2;
    const shakeY = (Math.random() - 0.5) * engine.shakeIntensity * 2;

    const scaleX = cw / ARENA_WIDTH;
    const scaleY = ch / ARENA_HEIGHT;
    const baseScale = Math.max(scaleX, scaleY);

    ctx.save();
    ctx.translate(cw * 0.5 + shakeX * baseScale, ch * 0.5 + shakeY * baseScale);
    ctx.scale(baseScale * this.camZoom, baseScale * this.camZoom);
    ctx.translate(-this.camX, -ARENA_HEIGHT * 0.52);

    // Background parallax stage
    renderStage(ctx, engine.config.stageId, this.time, this.camX);

    // Dynamic floor light pools & contact shadows under fighters
    for (const f of engine.fighters) {
      const heightRatio = Math.max(0.25, 1 - (FLOOR_Y - f.y) / 260);
      // Colored aura light pool when Rizz is full / Golden / Sigma
      if (f.rizz >= f.maxRizz || f.goldenTimer > 0 || f.sigmaTimer > 0) {
        const auraColor = f.goldenTimer > 0 ? '#FDE047' : f.sigmaTimer > 0 ? '#A855F7' : FIGHTERS[f.id].palette.aura;
        const pool = ctx.createRadialGradient(f.x, FLOOR_Y + 6, 8, f.x, FLOOR_Y + 6, 88 * f.scale);
        pool.addColorStop(0, auraColor + '77');
        pool.addColorStop(1, 'transparent');
        ctx.fillStyle = pool;
        ctx.beginPath();
        ctx.ellipse(f.x, FLOOR_Y + 6, 88 * f.scale, 22, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.save();
      ctx.fillStyle = 'rgba(10, 6, 22, 0.48)';
      ctx.beginPath();
      ctx.ellipse(f.x, FLOOR_Y + 6, 52 * heightRatio * f.scale, 14 * heightRatio, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Dynamic floor light pools under projectiles
    for (const p of engine.projectiles) {
      const pool = ctx.createRadialGradient(p.x, FLOOR_Y + 6, 4, p.x, FLOOR_Y + 6, 48);
      pool.addColorStop(0, p.color + '66');
      pool.addColorStop(1, 'transparent');
      ctx.fillStyle = pool;
      ctx.beginPath();
      ctx.ellipse(p.x, FLOOR_Y + 6, 48, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Visual-only pose interpolation (does not mutate simulation poses)
    const drawPoses: [SkeletonPose, SkeletonPose] = [engine.poses[0], engine.poses[1]];
    for (let i = 0; i < 2; i++) {
      const target = engine.poses[i];
      const prev = this.smoothPoses[i];
      const jumpDist = prev ? Math.hypot(prev.pelvis.x - target.pelvis.x, prev.pelvis.y - target.pelvis.y) : 999;
      if (!prev || jumpDist > 120) {
        this.smoothPoses[i] = target;
      } else {
        const f = engine.fighters[i];
        const alpha = f.state === 'attack' || f.state === 'hitstun' || f.state === 'roll_f' || f.state === 'roll_b' ? 0.85 : 0.48;
        this.smoothPoses[i] = blendPose(prev, target, alpha);
      }
      drawPoses[i] = this.smoothPoses[i]!;
    }

    // Weapon trails behind fighters
    this.vfx.renderWeaponTrail(ctx, f0);
    this.vfx.renderWeaponTrail(ctx, f1);

    // Fighters
    renderFighter(ctx, f0, drawPoses[0]);
    renderFighter(ctx, f1, drawPoses[1]);

    // Projectiles
    for (const p of engine.projectiles) {
      this.vfx.renderProjectile(ctx, p);
    }

    // World VFX bursts, sparks, dust & comic text
    this.vfx.renderWorldEffects(ctx);

    // Foreground parallax depth framing
    renderStageForeground(ctx, engine.config.stageId, this.time, this.camX);

    ctx.restore();

    // Subtle cinematic edge vignette
    const vig = ctx.createRadialGradient(cw * 0.5, ch * 0.5, Math.min(cw, ch) * 0.38, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.72);
    vig.addColorStop(0, 'transparent');
    vig.addColorStop(1, 'rgba(8, 4, 20, 0.42)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, cw, ch);

    // Full-screen anime impact lines, flashes & Ultimate Cut-in
    this.vfx.renderScreenOverlay(ctx, cw, ch);
  }
}
