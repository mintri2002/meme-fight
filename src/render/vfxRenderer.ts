import { FIGHTERS } from '../data/fighters.ts';
import type { FighterId, FighterState, ProjectileState } from '../data/types.ts';
import { WEAPONS } from '../data/weapons.ts';
import { drawMemeHead } from './characterRenderer.ts';

export interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  scale: number;
  life: number;
  maxLife: number;
  rot: number;
  burstBg: boolean;
}

export interface HitBurst {
  x: number;
  y: number;
  color: string;
  radius: number;
  life: number;
  maxLife: number;
  spikes: number;
  isBlock: boolean;
}

export interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
  gravity: number;
}

export interface DustPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  life: number;
  maxLife: number;
}

export interface UltCutin {
  fighterId: FighterId;
  text: string;
  color: string;
  timer: number;
  maxTimer: number;
}

export class VfxSystem {
  public texts: FloatingText[] = [];
  public bursts: HitBurst[] = [];
  public sparks: SparkParticle[] = [];
  public dusts: DustPuff[] = [];
  public cutin: UltCutin | null = null;
  public screenFlash = 0;
  public impactFrames = 0;

  public spawnText(
    x: number,
    y: number,
    text: string,
    color = '#FFE047',
    scale = 1.0,
    burstBg = true
  ): void {
    this.texts.push({
      x,
      y,
      vy: -1.7,
      text,
      color,
      scale,
      life: 0,
      maxLife: 48,
      rot: (Math.random() - 0.5) * 0.2,
      burstBg,
    });
  }

  public spawnSparks(x: number, y: number, color: string, count = 12, speed = 10): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = speed * (0.45 + Math.random() * 0.9);
      this.sparks.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 2.5,
        color,
        size: 3.5 + Math.random() * 4.5,
        life: 0,
        maxLife: 18 + Math.floor(Math.random() * 14),
        gravity: 0.35,
      });
    }
  }

  public spawnDust(x: number, y: number, count = 5, color = '#F1E8D5'): void {
    for (let i = 0; i < count; i++) {
      this.dusts.push({
        x: x + (Math.random() - 0.5) * 32,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 3.8,
        vy: -0.6 - Math.random() * 1.4,
        radius: 9 + Math.random() * 11,
        color,
        life: 0,
        maxLife: 20 + Math.floor(Math.random() * 10),
      });
    }
  }

  public spawnBurst(x: number, y: number, color: string, heavy = false, isBlock = false): void {
    this.bursts.push({
      x,
      y,
      color,
      radius: heavy ? 64 : 40,
      life: 0,
      maxLife: heavy ? 20 : 14,
      spikes: heavy ? 12 : 8,
      isBlock,
    });
    this.spawnSparks(x, y, isBlock ? '#7DD3FC' : color, heavy ? 18 : 10, heavy ? 13 : 8);
    if (heavy && !isBlock) {
      this.screenFlash = 0.28;
      this.impactFrames = 2;
    }
  }

  public triggerUltCutin(fighterId: FighterId, text: string, color: string): void {
    this.cutin = { fighterId, text, color, timer: 34, maxTimer: 34 };
    this.screenFlash = 0.55;
    this.impactFrames = 3;
  }

  public clear(): void {
    this.texts = [];
    this.bursts = [];
    this.sparks = [];
    this.dusts = [];
    this.cutin = null;
    this.screenFlash = 0;
    this.impactFrames = 0;
  }

  public update(): void {
    for (let i = this.texts.length - 1; i >= 0; i--) {
      const t = this.texts[i];
      t.life++;
      t.y += t.vy;
      t.vy *= 0.91;
      if (t.life >= t.maxLife) this.texts.splice(i, 1);
    }
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      this.bursts[i].life++;
      if (this.bursts[i].life >= this.bursts[i].maxLife) this.bursts.splice(i, 1);
    }
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.life++;
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += sp.gravity;
      sp.vx *= 0.94;
      if (sp.life >= sp.maxLife) this.sparks.splice(i, 1);
    }
    for (let i = this.dusts.length - 1; i >= 0; i--) {
      const d = this.dusts[i];
      d.life++;
      d.x += d.vx;
      d.y += d.vy;
      d.radius += 0.55;
      if (d.life >= d.maxLife) this.dusts.splice(i, 1);
    }
    if (this.cutin) {
      this.cutin.timer--;
      if (this.cutin.timer <= 0) this.cutin = null;
    }
    this.screenFlash = Math.max(0, this.screenFlash - 0.04);
    if (this.impactFrames > 0) this.impactFrames--;
  }

  public renderWeaponTrail(ctx: CanvasRenderingContext2D, f: FighterState): void {
    if (f.weaponTrail.length < 2) return;
    const w = WEAPONS[f.weaponId];
    ctx.save();
    for (let i = 0; i < f.weaponTrail.length - 1; i++) {
      const a = f.weaponTrail[i];
      const b = f.weaponTrail[i + 1];
      const alpha = Math.max(0, a.alpha * (1 - i / f.weaponTrail.length));
      // Outer colored energy ribbon
      ctx.globalAlpha = alpha * 0.72;
      ctx.fillStyle = w.trailColor;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(b.bx * 0.35 + b.x * 0.65, b.by * 0.35 + b.y * 0.65);
      ctx.lineTo(a.bx * 0.35 + a.x * 0.65, a.by * 0.35 + a.y * 0.65);
      ctx.closePath();
      ctx.fill();

      // White hot core edge
      ctx.globalAlpha = alpha * 0.9;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = Math.max(1.5, 5 * alpha);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  public renderProjectile(ctx: CanvasRenderingContext2D, p: ProjectileState): void {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.shape === 'shockwave' || p.shape === 'stare' ? 0 : p.angle);
    ctx.strokeStyle = '#141026';
    ctx.lineWidth = 4;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 14;

    switch (p.shape) {
      case 'brick':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-22, -13, 44, 26, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = p.accent;
        ctx.fillRect(-13, -4, 26, 6);
        break;
      case 'sign':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -24);
        ctx.lineTo(24, 19);
        ctx.lineTo(-24, 19);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#141026';
        ctx.font = '900 22px "Be Vietnam Pro", "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('?', 0, 6);
        break;
      case 'bubble':
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-6, -6, 6.5, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'bone':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-22, -6, 44, 12, 6);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-19, -7, 7.5, 0, Math.PI * 2);
        ctx.arc(-19, 7, 7.5, 0, Math.PI * 2);
        ctx.arc(19, -7, 7.5, 0, Math.PI * 2);
        ctx.arc(19, 7, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 'ring':
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius - 7, 0, Math.PI * 1.4);
        ctx.stroke();
        break;
      case 'shockwave':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(-28, 26);
        ctx.lineTo(0, -32);
        ctx.lineTo(28, 26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'stare': {
        const dir = Math.sign(p.vx || 1);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(dir * 36, 0);
        ctx.lineTo(-dir * 26, -13);
        ctx.lineTo(-dir * 16, 0);
        ctx.lineTo(-dir * 26, 13);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }
      case 'shoe':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-22, -10, 44, 20, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = p.accent;
        ctx.fillRect(-14, 5, 28, 4);
        break;
      case 'bomb':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = p.accent;
        ctx.beginPath();
        ctx.arc(0, -p.radius - 4, 6, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'cup':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-14, -14, 28, 28, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(-14, -18, 28, 8);
        break;
      case 'clapper':
        ctx.fillStyle = p.color;
        ctx.fillRect(-20, -14, 40, 28);
        ctx.strokeRect(-20, -14, 40, 28);
        ctx.fillStyle = p.accent;
        ctx.fillRect(-20, -14, 40, 8);
        break;
      case 'crown':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(-20, 14);
        ctx.lineTo(-18, -12);
        ctx.lineTo(-6, 0);
        ctx.lineTo(0, -18);
        ctx.lineTo(6, 0);
        ctx.lineTo(18, -12);
        ctx.lineTo(20, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'salad':
        ctx.fillStyle = p.accent;
        ctx.beginPath();
        ctx.arc(0, 4, 18, 0, Math.PI);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, 15, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        break;
      case 'violin':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(-6, 0, 12, 9, 0, 0, Math.PI * 2);
        ctx.ellipse(8, 0, 9, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 'rainbow':
        ctx.fillStyle = '#EF4444'; ctx.fillRect(-26, -12, 52, 6);
        ctx.fillStyle = '#FACC15'; ctx.fillRect(-26, -6, 52, 6);
        ctx.fillStyle = '#22C55E'; ctx.fillRect(-26, 0, 52, 6);
        ctx.fillStyle = '#38BDF8'; ctx.fillRect(-26, 6, 52, 6);
        break;
      case 'arrow':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(24, 0);
        ctx.lineTo(-6, -18);
        ctx.lineTo(-6, -7);
        ctx.lineTo(-24, -7);
        ctx.lineTo(-24, 7);
        ctx.lineTo(-6, 7);
        ctx.lineTo(-6, 18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'fire':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 2, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = p.accent;
        ctx.beginPath();
        ctx.arc(2, 0, 9, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'laser':
        ctx.fillStyle = p.color;
        ctx.fillRect(-34, -8, 68, 16);
        ctx.fillStyle = p.accent;
        ctx.fillRect(-34, -3, 68, 6);
        break;
      case 'coin':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = p.accent;
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'carrot':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(24, 0);
        ctx.lineTo(-18, -11);
        ctx.lineTo(-18, 11);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'fist':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-18, -14, 36, 28, 10);
        ctx.fill();
        ctx.stroke();
        break;
      case 'bullet':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-18, -6, 36, 12, 6);
        ctx.fill();
        ctx.stroke();
        break;
      case 'phone':
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.roundRect(-12, -20, 24, 40, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = p.color;
        ctx.fillRect(-8, -14, 16, 24);
        break;
      case 'banana':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 6, 18, Math.PI * 1.05, Math.PI * 1.95);
        ctx.lineTo(10, 8);
        ctx.lineTo(-10, 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'yuzu':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = p.accent;
        ctx.fillRect(-2, -19, 6, 5);
        break;
      case 'bongo':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-20, -10, 18, 20, 5);
        ctx.roundRect(2, -10, 18, 20, 5);
        ctx.fill();
        ctx.stroke();
        break;
      case 'mushroom':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(-6, -2, 12, 18);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, -2, 16, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'wine':
        ctx.fillStyle = p.accent;
        ctx.fillRect(-2, 4, 4, 16);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, -6, 11, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'mic':
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(-5, -4, 10, 22);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, -10, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 'sandwich':
        ctx.fillStyle = p.color;
        ctx.fillRect(-20, -12, 40, 24);
        ctx.fillStyle = p.accent;
        ctx.fillRect(-20, -3, 40, 6);
        ctx.strokeRect(-20, -12, 40, 24);
        break;
      case 'flask':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(-6, -18);
        ctx.lineTo(6, -18);
        ctx.lineTo(16, 14);
        ctx.lineTo(-16, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'lightning':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(16, -12);
        ctx.lineTo(-8, 2);
        ctx.lineTo(4, 2);
        ctx.lineTo(-16, 14);
        ctx.lineTo(2, -4);
        ctx.lineTo(-6, -4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'cheese':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(-18, 12);
        ctx.lineTo(18, 12);
        ctx.lineTo(8, -14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'peanut':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(-7, 0, 9, 8, 0, 0, Math.PI * 2);
        ctx.ellipse(7, 0, 9, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 'donut':
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F0A1E';
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
        break;
    }
    ctx.restore();
  }

  public renderWorldEffects(ctx: CanvasRenderingContext2D): void {
    // Dust puffs at feet
    for (const d of this.dusts) {
      const p = d.life / d.maxLife;
      ctx.save();
      ctx.globalAlpha = (1 - p) * 0.58;
      ctx.fillStyle = d.color;
      ctx.strokeStyle = '#141026';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Hit bursts
    for (const b of this.bursts) {
      const p = b.life / b.maxLife;
      const r = b.radius * (0.45 + p * 0.95);
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.globalAlpha = 1 - p;
      if (b.isBlock) {
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 8 * (1 - p);
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = b.color;
        ctx.strokeStyle = '#141026';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let i = 0; i < b.spikes * 2; i++) {
          const ang = (i * Math.PI) / b.spikes;
          const rad = i % 2 === 0 ? r : r * 0.36;
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Bright inner flash circle
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.28 * (1 - p), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Directional physics sparks
    for (const sp of this.sparks) {
      const p = sp.life / sp.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - p;
      ctx.strokeStyle = sp.color;
      ctx.lineWidth = sp.size * (1 - p * 0.5);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sp.x, sp.y);
      ctx.lineTo(sp.x - sp.vx * 1.4, sp.y - sp.vy * 1.4);
      ctx.stroke();
      ctx.restore();
    }

    // Comic pop-up text with starburst backing
    for (const t of this.texts) {
      const p = t.life / t.maxLife;
      const pop = p < 0.14 ? 0.45 + (p / 0.14) * 0.8 : 1.25 - (p - 0.14) * 0.28;
      ctx.save();
      ctx.translate(t.x, t.y);
      ctx.rotate(t.rot);
      ctx.scale(t.scale * pop, t.scale * pop);
      ctx.globalAlpha = p > 0.72 ? (1 - p) / 0.28 : 1;

      if (t.burstBg && t.scale >= 1.15) {
        ctx.fillStyle = '#141026';
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
          const a = (i * Math.PI) / 8;
          const rx = (i % 2 === 0 ? 78 : 54);
          const ry = (i % 2 === 0 ? 34 : 22);
          const bx = Math.cos(a) * rx;
          const by = Math.sin(a) * ry;
          if (i === 0) ctx.moveTo(bx, by);
          else ctx.lineTo(bx, by);
        }
        ctx.closePath();
        ctx.fill();
      }

      ctx.font = '900 34px "Be Vietnam Pro", "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // 3D drop extrusion
      ctx.fillStyle = '#141026';
      ctx.fillText(t.text, 4, 4);
      ctx.strokeStyle = '#141026';
      ctx.lineWidth = 8;
      ctx.lineJoin = 'round';
      ctx.strokeText(t.text, 0, 0);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, 0, 0);
      ctx.restore();
    }
  }

  public renderScreenOverlay(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    // 2-frame anime impact radial speedlines
    if (this.impactFrames > 0) {
      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.lineWidth = 3.5;
      for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI * 2) / 24 + 0.12;
        const rIn = Math.min(w, h) * (0.28 + (i % 3) * 0.06);
        const rOut = Math.max(w, h) * 0.78;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
        ctx.lineTo(Math.cos(a) * rOut, Math.sin(a) * rOut);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (this.screenFlash > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(255,255,255,${this.screenFlash})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    if (this.cutin) {
      const c = this.cutin;
      const def = FIGHTERS[c.fighterId];
      const slide = Math.min(1, (c.maxTimer - c.timer) / 6);
      ctx.save();
      ctx.fillStyle = 'rgba(10, 6, 22, 0.78)';
      ctx.fillRect(0, 0, w, h);

      // Diagonal speed banner
      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.rotate(-0.075);
      ctx.fillStyle = c.color;
      ctx.strokeStyle = '#141026';
      ctx.lineWidth = 12;
      ctx.fillRect(-w * 0.75, -120, w * 1.5, 240);
      ctx.strokeRect(-w * 0.75, -120, w * 1.5, 240);

      // Speedlines + halftone dots
      ctx.strokeStyle = 'rgba(255,255,255,0.48)';
      ctx.lineWidth = 4;
      for (let i = -9; i <= 9; i++) {
        ctx.beginPath();
        ctx.moveTo(-w * 0.75, i * 12);
        ctx.lineTo(w * 0.75, i * 12);
        ctx.stroke();
      }
      ctx.restore();

      // Radial burst behind portrait
      const px = w * 0.27 * slide + w * 0.05;
      const py = h * 0.5;
      ctx.save();
      ctx.translate(px, py);
      ctx.strokeStyle = '#FFE047';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 112, 0, Math.PI * 2);
      ctx.stroke();
      ctx.scale(3.15, 3.15);
      drawMemeHead(ctx, c.fighterId, 'ult', 30);
      ctx.restore();

      // Bold extruded Ultimate text
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 30px "Be Vietnam Pro", "Segoe UI", Roboto, sans-serif';
      ctx.strokeStyle = '#141026';
      ctx.lineWidth = 8;
      ctx.strokeText(def.name, w * 0.63, h * 0.39);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(def.name, w * 0.63, h * 0.39);

      ctx.font = '900 58px "Be Vietnam Pro", "Segoe UI", Roboto, sans-serif';
      ctx.fillStyle = '#141026';
      ctx.fillText(c.text, w * 0.63 + 6, h * 0.54 + 6);
      ctx.lineWidth = 13;
      ctx.strokeText(c.text, w * 0.63, h * 0.54);
      ctx.fillStyle = '#FFE047';
      ctx.fillText(c.text, w * 0.63, h * 0.54);
      ctx.restore();

      ctx.restore();
    }
  }
}
