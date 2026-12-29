import { FIGHTERS } from '../data/fighters.ts';
import type { FaceMood, FighterId, FighterState, SkeletonPose, Vec2, WeaponId } from '../data/types.ts';
import { WEAPONS } from '../data/weapons.ts';
import { getFaceMood } from '../sim/fighter.ts';
import { drawCustomBody, getLimbWidthMult } from './bodyRenderer.ts';
import { drawSpecHead } from './specHeadRenderer.ts';

const OUTLINE = '#141026';

// Tapered anatomical/clothed comic limb with cel-shadow band, specular rim highlight, and bold outline
function drawTaperedLimb(
  ctx: CanvasRenderingContext2D,
  a: Vec2,
  b: Vec2,
  rA: number,
  rB: number,
  fill: string,
  shade: string,
  highlight: string | null = null,
  outlineW = 3.8
): void {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len < 0.5) return;
  const ang = Math.atan2(dy, dx);

  ctx.save();
  ctx.translate(a.x, a.y);
  ctx.rotate(ang);

  const buildPath = () => {
    ctx.beginPath();
    ctx.arc(0, 0, rA, Math.PI * 0.5, -Math.PI * 0.5);
    ctx.lineTo(len, -rB);
    ctx.arc(len, 0, rB, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
  };

  // Fill
  buildPath();
  ctx.fillStyle = fill;
  ctx.fill();

  // Clip for cel-shadow & highlight
  ctx.save();
  ctx.clip();
  // Underside cel shadow band
  ctx.fillStyle = shade;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.moveTo(-rA, rA * 0.1);
  ctx.lineTo(len + rB, rB * 0.12);
  ctx.lineTo(len + rB, Math.max(rA, rB) + 8);
  ctx.lineTo(-rA, Math.max(rA, rB) + 8);
  ctx.closePath();
  ctx.fill();

  // Top specular rim highlight
  if (highlight) {
    ctx.fillStyle = highlight;
    ctx.globalAlpha = 0.34;
    ctx.beginPath();
    ctx.moveTo(0, -rA + 2);
    ctx.lineTo(len, -rB + 2);
    ctx.lineTo(len, -rB * 0.35);
    ctx.lineTo(0, -rA * 0.35);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Bold ink outline
  buildPath();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = outlineW;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.restore();
}

function drawMartialShoe(
  ctx: CanvasRenderingContext2D,
  pos: Vec2,
  facing: 1 | -1,
  scale: number,
  color: string,
  accent: string
): void {
  ctx.save();
  ctx.translate(pos.x, pos.y);
  ctx.scale(facing * scale, scale);

  // Sole
  ctx.fillStyle = '#0F0A1E';
  ctx.beginPath();
  ctx.roundRect(-13, 1, 36, 9, 4);
  ctx.fill();

  // Upper shoe
  ctx.fillStyle = color;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-11, -11);
  ctx.lineTo(8, -11);
  ctx.quadraticCurveTo(22, -8, 24, 3);
  ctx.lineTo(-13, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Highlight stripe
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -3);
  ctx.lineTo(14, -1);
  ctx.stroke();

  ctx.restore();
}

function drawHandFist(
  ctx: CanvasRenderingContext2D,
  pos: Vec2,
  scale: number,
  skinColor: string,
  wrapColor: string | null = null
): void {
  ctx.save();
  ctx.translate(pos.x, pos.y);
  ctx.fillStyle = wrapColor ?? skinColor;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(0, 0, 8.8 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Knuckle shine
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.arc(-2 * scale, -3 * scale, 3 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFlaredCuff(
  ctx: CanvasRenderingContext2D,
  pos: Vec2,
  prevPos: Vec2,
  width: number,
  color: string,
  accent: string
): void {
  const dx = pos.x - prevPos.x;
  const dy = pos.y - prevPos.y;
  const ang = Math.atan2(dy, dx);
  ctx.save();
  ctx.translate(pos.x, pos.y);
  ctx.rotate(ang);
  ctx.fillStyle = color;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.roundRect(-8, -width * 0.5, 13, width, 4);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-3, -width * 0.36);
  ctx.lineTo(-3, width * 0.36);
  ctx.stroke();
  ctx.restore();
}

// Multi-segment animated flowing cloth ribbon (headband tails, sigma scarf, coattails)
function drawFlowingRibbon(
  ctx: CanvasRenderingContext2D,
  anchor: Vec2,
  facing: 1 | -1,
  scale: number,
  length: number,
  width: number,
  color: string,
  trimColor: string,
  phase: number,
  droop = 0.25
): void {
  const segs = 5;
  const step = (length * scale) / segs;
  const pts: Vec2[] = [anchor];
  let cx = anchor.x;
  let cy = anchor.y;
  for (let i = 1; i <= segs; i++) {
    const wave = Math.sin(phase * 0.22 - i * 0.95) * (4.5 + i * 2.1) * scale;
    cx -= facing * step;
    cy += droop * step + wave * 0.45;
    pts.push({ x: cx, y: cy });
  }

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Outline
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = (width + 6) * scale;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  // Main cloth
  ctx.strokeStyle = color;
  ctx.lineWidth = width * scale;
  ctx.stroke();

  // Bright trim
  ctx.strokeStyle = trimColor;
  ctx.lineWidth = Math.max(1.8, width * 0.28) * scale;
  ctx.globalAlpha = 0.85;
  ctx.stroke();
  ctx.restore();
}

function drawAnimalTail(
  ctx: CanvasRenderingContext2D,
  pelvis: Vec2,
  facing: 1 | -1,
  scale: number,
  style: 'shiba' | 'cat',
  phase: number
): void {
  const wag = Math.sin(phase * 0.2) * 8 * scale;
  ctx.save();
  ctx.translate(pelvis.x - facing * 12 * scale, pelvis.y - 4 * scale);
  ctx.scale(facing * scale, scale);
  ctx.strokeStyle = OUTLINE;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (style === 'shiba') {
    // Fluffy curled Shiba tail
    ctx.fillStyle = '#F5B041';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-24, -4 + wag * 0.2, -38, -28 + wag * 0.3, -18, -36 + wag * 0.2);
    ctx.bezierCurveTo(-4, -40 + wag * 0.2, 2, -22, -10, -18);
    ctx.bezierCurveTo(-18, -16, -12, -8, 0, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cream tip highlight
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.arc(-20, -29 + wag * 0.2, 6.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Sleek cat tail with glowing neon tip
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-28, 4, -42, -22 + wag * 0.4, -28, -46 + wag * 0.5);
    ctx.stroke();
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 8.5;
    ctx.stroke();
    // Neon tip
    ctx.strokeStyle = '#22D3EE';
    ctx.shadowColor = '#22D3EE';
    ctx.shadowBlur = 10;
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(-34, -34 + wag * 0.45);
    ctx.lineTo(-28, -46 + wag * 0.5);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  ctx.restore();
}

function drawWeaponSegment(
  ctx: CanvasRenderingContext2D,
  base: Vec2,
  tip: Vec2,
  weaponId: WeaponId,
  scale: number,
  spinAngle = 0
): void {
  const dx = tip.x - base.x;
  const dy = tip.y - base.y;
  const len = Math.hypot(dx, dy);
  const ang = Math.atan2(dy, dx);

  ctx.save();
  ctx.translate(base.x, base.y);
  ctx.rotate(ang);
  ctx.scale(scale, scale);

  const l = len / Math.max(0.01, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  switch (weaponId) {
    case 'bamboo_staff': {
      const grad = ctx.createLinearGradient(0, -7, 0, 7);
      grad.addColorStop(0, '#BEF264');
      grad.addColorStop(0.5, '#65A30D');
      grad.addColorStop(1, '#365314');
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 17.5;
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(l + 4, 0);
      ctx.stroke();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 10.5;
      ctx.stroke();
      // Bamboo segments & golden grip wrap
      ctx.fillStyle = '#FF4D6D';
      ctx.fillRect(-10, -5.5, 22, 11);
      ctx.strokeStyle = '#ECFCCB';
      ctx.lineWidth = 3;
      for (const frac of [0.3, 0.58, 0.86]) {
        const nx = l * frac;
        ctx.beginPath();
        ctx.moveTo(nx, -6);
        ctx.lineTo(nx, 6);
        ctx.stroke();
      }
      // Small bamboo leaf tassel at tip
      ctx.fillStyle = '#4ADE80';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(l, -2);
      ctx.quadraticCurveTo(l - 12, -20, l - 24, -10);
      ctx.quadraticCurveTo(l - 12, -4, l, -2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'umad_scepter': {
      const grad = ctx.createLinearGradient(0, -5, 0, 5);
      grad.addColorStop(0, '#FEF08A');
      grad.addColorStop(1, '#D97706');
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(l - 14, 0);
      ctx.stroke();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 8;
      ctx.stroke();
      // Golden starburst emblem
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(l, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(l, 0, 14, -Math.PI * 0.7, Math.PI * 0.1);
      ctx.stroke();
      ctx.fillStyle = OUTLINE;
      ctx.font = '900 24px "Be Vietnam Pro", "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', l, 2);
      break;
    }
    case 'lotus_blades': {
      const grad = ctx.createLinearGradient(0, -14, l, 12);
      grad.addColorStop(0, '#15803D');
      grad.addColorStop(0.5, '#4ADE80');
      grad.addColorStop(1, '#FEF08A');
      ctx.fillStyle = grad;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-8, -5);
      ctx.lineTo(l * 0.55, -16);
      ctx.quadraticCurveTo(l * 0.92, -10, l + 12, 0);
      ctx.quadraticCurveTo(l * 0.78, 12, l * 0.4, 9);
      ctx.lineTo(-8, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glowing lotus central vein
      ctx.strokeStyle = '#FEF9C3';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(l * 0.85, -2);
      ctx.stroke();
      break;
    }
    case 'bonk_bat': {
      const grad = ctx.createLinearGradient(0, -15, 0, 15);
      grad.addColorStop(0, '#FDE68A');
      grad.addColorStop(0.45, '#D97706');
      grad.addColorStop(1, '#78350F');
      ctx.fillStyle = grad;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(-12, -5.5);
      ctx.lineTo(l * 0.34, -7.5);
      ctx.lineTo(l - 8, -17);
      ctx.quadraticCurveTo(l + 14, 0, l - 8, 17);
      ctx.lineTo(l * 0.34, 7.5);
      ctx.lineTo(-12, 5.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Dark athletic grip tape
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-11, -6, 25, 12);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      for (const gx of [-5, 2, 9]) {
        ctx.beginPath();
        ctx.moveTo(gx, -6);
        ctx.lineTo(gx + 3, 6);
        ctx.stroke();
      }
      // Iconic BONK stamp
      ctx.fillStyle = '#451A03';
      ctx.font = '900 13px "Be Vietnam Pro", "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('BONK', l * 0.7, 1);
      break;
    }
    case 'neon_chakram': {
      ctx.translate(l * 0.74, 0);
      ctx.rotate(spinAngle * 2.5);
      ctx.shadowColor = '#22D3EE';
      ctx.shadowBlur = 12;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.arc(0, 0, 27, 0, Math.PI * 2);
      ctx.stroke();
      const ringGrad = ctx.createLinearGradient(-27, -27, 27, 27);
      ringGrad.addColorStop(0, '#EC4899');
      ringGrad.addColorStop(1, '#22D3EE');
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 21, -0.5, Math.PI * 0.9);
      ctx.stroke();
      ctx.shadowBlur = 0;
      break;
    }
    case 'tung_club': {
      const grad = ctx.createLinearGradient(0, -11, 0, 11);
      grad.addColorStop(0, '#FDBA74');
      grad.addColorStop(0.5, '#9A5B2F');
      grad.addColorStop(1, '#431407');
      ctx.fillStyle = grad;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.roundRect(-16, -10.5, l + 22, 21, 9);
      ctx.fill();
      ctx.stroke();
      // Carved ember-glow rings
      ctx.fillStyle = '#FB923C';
      ctx.shadowColor = '#FB923C';
      ctx.shadowBlur = 8;
      ctx.fillRect(l * 0.28, -10, 9, 20);
      ctx.fillRect(l * 0.72, -10, 11, 20);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(l * 0.42, -5);
      ctx.lineTo(l * 0.65, -5);
      ctx.stroke();
      break;
    }
    case 'mewing_gauntlets': {
      const grad = ctx.createLinearGradient(-10, -18, 36, 18);
      grad.addColorStop(0, '#94A3B8');
      grad.addColorStop(0.5, '#475569');
      grad.addColorStop(1, '#1E293B');
      ctx.fillStyle = grad;
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.roundRect(-12, -19, 50, 38, 11);
      ctx.fill();
      ctx.stroke();
      // Glowing purple Sigma knuckle core & cracks
      ctx.fillStyle = '#C084FC';
      ctx.shadowColor = '#A855F7';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(16, 0, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#E9D5FF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(16, -8);
      ctx.lineTo(25, -14);
      ctx.moveTo(16, 8);
      ctx.lineTo(27, 13);
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}

function drawSculptedTorso(
  ctx: CanvasRenderingContext2D,
  f: FighterState,
  pose: SkeletonPose,
  outfitCol: string,
  shadeCol: string,
  skinCol: string
): void {
  const def = FIGHTERS[f.id];
  const pal = def.palette;
  const s = pose.scale;
  const midX = (pose.pelvis.x + pose.torso.x) * 0.5;
  const midY = (pose.pelvis.y + pose.torso.y) * 0.5;
  const len = Math.hypot(pose.torso.x - pose.pelvis.x, pose.torso.y - pose.pelvis.y);

  ctx.save();
  ctx.translate(midX, midY);
  ctx.rotate(pose.bodyAngle);
  ctx.scale(f.facing, 1);

  const halfL = len * 0.54;
  const topW = f.id === 'chad_x' ? 30 * s : f.id === 'sahuron' ? 24 * s : 26 * s;
  const botW = f.id === 'chad_x' ? 19 * s : f.id === 'sahuron' ? 21 * s : 20 * s;

  // Sculpted V-taper torso polygon
  const pathTorso = () => {
    ctx.beginPath();
    ctx.moveTo(-topW, -halfL);
    ctx.quadraticCurveTo(0, -halfL - 9 * s, topW, -halfL);
    ctx.lineTo(botW, halfL);
    ctx.quadraticCurveTo(0, halfL + 7 * s, -botW, halfL);
    ctx.closePath();
  };

  pathTorso();
  ctx.fillStyle = f.id === 'cheemso' ? '#991B1B' : outfitCol;
  ctx.fill();

  // Cel shadow on back half
  ctx.save();
  ctx.clip();
  ctx.fillStyle = f.id === 'cheemso' ? '#7F1D1D' : shadeCol;
  ctx.globalAlpha = 0.5;
  ctx.fillRect(-topW - 6, -halfL - 10, topW * 0.9, len + 20);

  // Character-specific torso costume details
  ctx.globalAlpha = 1;
  switch (f.id) {
    case 'nooby':
      // Crisp white Gi V-lapel & pink trim
      ctx.fillStyle = skinCol;
      ctx.beginPath();
      ctx.moveTo(-9 * s, -halfL - 4 * s);
      ctx.lineTo(14 * s, -halfL - 4 * s);
      ctx.lineTo(3 * s, -4 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3 * s;
      ctx.stroke();
      ctx.strokeStyle = '#FF4D6D';
      ctx.lineWidth = 5 * s;
      ctx.beginPath();
      ctx.moveTo(-10 * s, -halfL);
      ctx.lineTo(10 * s, halfL);
      ctx.stroke();
      break;
    case 'trollo':
      // Tuxedo white shirt V + giant red bowtie
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-10 * s, -halfL - 4 * s);
      ctx.lineTo(14 * s, -halfL - 4 * s);
      ctx.lineTo(2 * s, 10 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();
      // Red bowtie
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(-8 * s, -halfL + 6 * s);
      ctx.lineTo(2 * s, -halfL + 11 * s);
      ctx.lineTo(12 * s, -halfL + 5 * s);
      ctx.lineTo(12 * s, -halfL + 17 * s);
      ctx.lineTo(2 * s, -halfL + 12 * s);
      ctx.lineTo(-8 * s, -halfL + 18 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'pepo':
      // Golden frog-belly zen tunic & wooden bead necklace
      ctx.fillStyle = '#4ADE80';
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.ellipse(4 * s, 4 * s, 13 * s, 20 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      for (let i = -3; i <= 3; i++) {
        ctx.fillStyle = '#FDE047';
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 2 * s;
        ctx.beginPath();
        ctx.arc(i * 6.2 * s, -halfL + 11 * s + Math.abs(i) * -1.4 * s, 4.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    case 'cheemso':
      // Fluffy golden Shiba chest exposed through open crimson vest
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.moveTo(-7 * s, -halfL - 2 * s);
      ctx.lineTo(16 * s, -halfL - 2 * s);
      ctx.lineTo(10 * s, halfL);
      ctx.lineTo(-2 * s, halfL);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#F5B041';
      ctx.lineWidth = 3 * s;
      ctx.stroke();
      break;
    case 'oiia_cat':
      // Neon cyber hoodie diagonal stripes & chest equalizer badge
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 5 * s;
      ctx.beginPath();
      ctx.moveTo(-topW, 2 * s);
      ctx.lineTo(topW, -16 * s);
      ctx.stroke();
      ctx.strokeStyle = '#EC4899';
      ctx.lineWidth = 4 * s;
      ctx.beginPath();
      ctx.moveTo(-topW, 11 * s);
      ctx.lineTo(topW, -7 * s);
      ctx.stroke();
      break;
    case 'sahuron':
      // Carved wood grain + glowing ember core rune
      ctx.strokeStyle = '#431407';
      ctx.lineWidth = 2.5 * s;
      for (const gx of [-10, 0, 10]) {
        ctx.beginPath();
        ctx.moveTo(gx * s, -halfL);
        ctx.quadraticCurveTo((gx + 4) * s, 0, gx * s, halfL);
        ctx.stroke();
      }
      ctx.fillStyle = '#FB923C';
      ctx.shadowColor = '#FB923C';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(4 * s, -4 * s, 7 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      break;
    case 'chad_x':
      // Chiseled muscular marble chest & abs peeking from ripped dark vest
      ctx.fillStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(-11 * s, -halfL - 2 * s);
      ctx.lineTo(15 * s, -halfL - 2 * s);
      ctx.lineTo(10 * s, halfL);
      ctx.lineTo(-4 * s, halfL);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.5 * s;
      // Pecs & abs lines
      ctx.beginPath();
      ctx.moveTo(-7 * s, -12 * s);
      ctx.quadraticCurveTo(3 * s, -6 * s, 12 * s, -12 * s);
      ctx.moveTo(3 * s, -9 * s);
      ctx.lineTo(3 * s, 18 * s);
      ctx.moveTo(-3 * s, 2 * s);
      ctx.lineTo(9 * s, 2 * s);
      ctx.moveTo(-3 * s, 12 * s);
      ctx.lineTo(9 * s, 12 * s);
      ctx.stroke();
      // Violet glowing rim
      ctx.strokeStyle = '#C084FC';
      ctx.lineWidth = 3.5 * s;
      ctx.beginPath();
      ctx.moveTo(-topW + 2 * s, -halfL + 4 * s);
      ctx.lineTo(-botW + 2 * s, halfL);
      ctx.stroke();
      break;
  }
  ctx.restore();

  // Outer torso outline
  pathTorso();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4.2;
  ctx.stroke();

  // Stylized belt / sash at waist
  ctx.fillStyle = pal.belt;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(-botW - 3 * s, halfL - 9 * s, (botW + 3 * s) * 2, 13 * s, 5 * s);
  ctx.fill();
  ctx.stroke();

  // Belt buckle / knot
  ctx.fillStyle = pal.outfitAccent;
  ctx.beginPath();
  ctx.roundRect(-3 * s, halfL - 10 * s, 12 * s, 15 * s, 4 * s);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export function drawMemeHead(
  ctx: CanvasRenderingContext2D,
  id: FighterId,
  mood: FaceMood,
  radius = 30
): void {
  const def = FIGHTERS[id];
  if (def.headSpec) {
    drawSpecHead(ctx, def, def.headSpec, mood, radius);
    return;
  }
  const skin = def.palette.skin;
  const shade = def.palette.skinShade;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const eyeGlow = mood === 'ult';

  // Ears behind head
  if (id === 'cheemso') {
    ctx.fillStyle = skin;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-22, -16);
    ctx.lineTo(-30, -45);
    ctx.lineTo(-6, -26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, -26);
    ctx.lineTo(28, -45);
    ctx.lineTo(24, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Inner ear blush
    ctx.fillStyle = '#FDBA74';
    ctx.beginPath();
    ctx.moveTo(-20, -21);
    ctx.lineTo(-24, -36);
    ctx.lineTo(-11, -26);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(11, -26);
    ctx.lineTo(22, -36);
    ctx.lineTo(20, -20);
    ctx.fill();
  } else if (id === 'oiia_cat') {
    ctx.fillStyle = skin;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-24, -12);
    ctx.lineTo(-28, -44);
    ctx.lineTo(-6, -26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, -26);
    ctx.lineTo(28, -44);
    ctx.lineTo(24, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F472B6';
    ctx.beginPath();
    ctx.moveTo(-21, -18);
    ctx.lineTo(-23, -35);
    ctx.lineTo(-11, -24);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(11, -24);
    ctx.lineTo(23, -35);
    ctx.lineTo(21, -18);
    ctx.fill();
  }

  // Head silhouette path
  const headPath = () => {
    ctx.beginPath();
    if (id === 'chad_x') {
      ctx.moveTo(-25, -31);
      ctx.lineTo(27, -31);
      ctx.lineTo(30, 5);
      ctx.lineTo(19, 30);
      ctx.lineTo(-4, 32);
      ctx.lineTo(-24, 18);
      ctx.closePath();
    } else if (id === 'sahuron') {
      ctx.roundRect(-23, -42, 46, 70, 16);
    } else if (id === 'pepo') {
      ctx.ellipse(2, 0, radius * 1.18, radius * 0.88, 0, 0, Math.PI * 2);
    } else if (id === 'trollo') {
      ctx.ellipse(2, -2, radius * 1.12, radius * 0.96, -0.07, 0, Math.PI * 2);
    } else {
      ctx.ellipse(0, 0, radius * 1.03, radius * 0.97, 0, 0, Math.PI * 2);
    }
  };

  // Multi-stop radial skin lighting
  const skinGrad = ctx.createRadialGradient(-8, -14, 4, 2, 2, radius * 1.35);
  skinGrad.addColorStop(0, id === 'chad_x' ? '#F5F5F4' : '#FFFFFF');
  skinGrad.addColorStop(0.28, skin);
  skinGrad.addColorStop(1, shade);

  headPath();
  ctx.fillStyle = skinGrad;
  ctx.fill();

  // Clip interior cel highlights & character marks
  ctx.save();
  ctx.clip();
  // Crisp rim highlight
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.beginPath();
  ctx.ellipse(-10, -22, 18, 9, -0.35, 0, Math.PI * 2);
  ctx.fill();

  if (id === 'sahuron') {
    ctx.strokeStyle = '#5C2C0C';
    ctx.lineWidth = 2.6;
    for (const wx of [-14, -4, 12, 19]) {
      ctx.beginPath();
      ctx.moveTo(wx, -40);
      ctx.quadraticCurveTo(wx + 4, 0, wx - 2, 28);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Bold outline
  headPath();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4.6;
  ctx.stroke();

  // Character-specific overlays
  if (id === 'nooby') {
    // Wojak forehead crease
    ctx.strokeStyle = '#B8A484';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -3);
    ctx.quadraticCurveTo(9, 1, 20, -4);
    ctx.stroke();

    // Knotted red dojo headband
    const hbGrad = ctx.createLinearGradient(0, -18, 0, -5);
    hbGrad.addColorStop(0, '#FF758F');
    hbGrad.addColorStop(1, '#E11D48');
    ctx.fillStyle = hbGrad;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.5;
    ctx.fillRect(-radius - 3, -18, radius * 2 + 6, 12);
    ctx.strokeRect(-radius - 3, -18, radius * 2 + 6, 12);
    // White knot emblem on side
    ctx.fillStyle = '#FFE047';
    ctx.beginPath();
    ctx.arc(8, -12, 3.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'chad_x') {
    // Swept sculpted glossy pompadour hair
    const hairGrad = ctx.createLinearGradient(-20, -46, 30, -16);
    hairGrad.addColorStop(0, '#3F3F46');
    hairGrad.addColorStop(0.5, '#18181B');
    hairGrad.addColorStop(1, '#09090B');
    ctx.fillStyle = hairGrad;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-27, -14);
    ctx.lineTo(-30, -37);
    ctx.quadraticCurveTo(4, -56, 35, -26);
    ctx.lineTo(25, -13);
    ctx.quadraticCurveTo(2, -24, -15, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Hair gloss streak
    ctx.strokeStyle = 'rgba(255,255,255,0.38)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-16, -34);
    ctx.quadraticCurveTo(6, -42, 22, -29);
    ctx.stroke();
    // Chiseled jawline & beard stubble
    ctx.strokeStyle = '#3F3F46';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-17, 13);
    ctx.lineTo(2, 24);
    ctx.lineTo(23, 12);
    ctx.stroke();
  } else if (id === 'pepo') {
    // Frog eye-bumps
    ctx.fillStyle = skin;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-2, -22, 13, Math.PI, 0);
    ctx.arc(17, -21, 13, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
  } else if (id === 'cheemso') {
    // Fluffy Shiba cheek tuft + cream snout
    ctx.fillStyle = '#FEF3C7';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(14, 11, 17, 12, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Cute black nose with shine
    ctx.fillStyle = OUTLINE;
    ctx.beginPath();
    ctx.ellipse(23, 6, 5.8, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(21.5, 4.5, 1.5, 0, Math.PI * 2);
    ctx.fill();
    // Rosy cheek
    ctx.fillStyle = 'rgba(255, 77, 109, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 8, 6.5, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'oiia_cat') {
    // Cute cat whiskers
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(22, 4); ctx.lineTo(35, 1);
    ctx.moveTo(22, 9); ctx.lineTo(35, 11);
    ctx.moveTo(-16, 4); ctx.lineTo(-28, 2);
    ctx.moveTo(-16, 9); ctx.lineTo(-28, 12);
    ctx.stroke();
    // Glowing neon disco visor
    const vGrad = ctx.createLinearGradient(-8, -12, 28, 2);
    vGrad.addColorStop(0, '#22D3EE');
    vGrad.addColorStop(1, '#EC4899');
    ctx.fillStyle = vGrad;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.roundRect(-8, -12, 36, 13, 5);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3;
    ctx.stroke();
    // Visor sheen
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(14, -8);
    ctx.stroke();
  } else if (id === 'trollo') {
    // Cheekbone crease lines
    ctx.strokeStyle = '#A1A1AA';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-8, 1, 9, Math.PI * 0.6, Math.PI * 1.2);
    ctx.stroke();
  }

  // === EYES ===
  if (mood === 'ko') {
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4.2;
    for (const ex of [-1, 16]) {
      ctx.beginPath();
      ctx.moveTo(ex - 5, -10);
      ctx.lineTo(ex + 5, 0);
      ctx.moveTo(ex + 5, -10);
      ctx.lineTo(ex - 5, 0);
      ctx.stroke();
    }
  } else if (mood === 'hurt') {
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-4, -9); ctx.lineTo(5, -4); ctx.lineTo(-4, 1);
    ctx.moveTo(21, -9); ctx.lineTo(12, -4); ctx.lineTo(21, 1);
    ctx.stroke();
    // Comic sweatdrop
    ctx.fillStyle = '#38BDF8';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-18, -14);
    ctx.quadraticCurveTo(-24, -4, -18, 0);
    ctx.quadraticCurveTo(-12, -4, -18, -14);
    ctx.fill();
    ctx.stroke();
  } else {
    if (eyeGlow) {
      ctx.shadowColor = def.palette.aura;
      ctx.shadowBlur = 16;
    }

    if (id === 'trollo') {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.ellipse(1, -9, 9, 5.5, 0.22, 0, Math.PI * 2);
      ctx.ellipse(19, -9, 9, 5.5, -0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = eyeGlow ? '#FACC15' : OUTLINE;
      ctx.beginPath();
      ctx.arc(4, -9, 2.8, 0, Math.PI * 2);
      ctx.arc(21, -9, 2.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'pepo') {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-2, -15, 9, 0, Math.PI * 2);
      ctx.arc(17, -14, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = eyeGlow ? '#FDE047' : OUTLINE;
      ctx.beginPath();
      ctx.arc(1, -14, 4, 0, Math.PI * 2);
      ctx.arc(19, -13, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(2.5, -15.5, 1.5, 0, Math.PI * 2);
      ctx.arc(20.5, -14.5, 1.5, 0, Math.PI * 2);
      ctx.fill();
      // Signature heavy frog half-lids
      ctx.fillStyle = skin;
      ctx.fillRect(-11, -24, 18, 7.5);
      ctx.fillRect(8, -23, 18, 7.5);
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-10, -16.5); ctx.lineTo(7, -16.5);
      ctx.moveTo(9, -15.5); ctx.lineTo(26, -15.5);
      ctx.stroke();
    } else if (id === 'sahuron') {
      // Wide staring glossy eyes
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-2, -10, 7.5, 0, Math.PI * 2);
      ctx.arc(14, -10, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = eyeGlow ? '#FB923C' : OUTLINE;
      ctx.beginPath();
      ctx.arc(0, -10, 3.8, 0, Math.PI * 2);
      ctx.arc(16, -10, 3.8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = eyeGlow ? def.palette.aura : OUTLINE;
      const eh = mood === 'attack' ? 3.5 : 5.2;
      ctx.beginPath();
      ctx.ellipse(2, -5, 4.4, eh, 0, 0, Math.PI * 2);
      ctx.ellipse(16, -5, 4.4, eh, 0, 0, Math.PI * 2);
      ctx.fill();
      // Glossy catchlight dots
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(3.2, -6.6, 1.8, 0, Math.PI * 2);
      ctx.arc(17.2, -6.6, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ult lens-flare cross glint
    if (eyeGlow) {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(10, -5); ctx.lineTo(26, -5);
      ctx.moveTo(18, -12); ctx.lineTo(18, 2);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    if (mood === 'attack' || mood === 'block' || mood === 'ult') {
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(-6, -14); ctx.lineTo(8, -9);
      ctx.moveTo(24, -14); ctx.lineTo(11, -9);
      ctx.stroke();
    }
  }

  // === MOUTHS ===
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3.5;
  if (id === 'trollo') {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-12, 3);
    ctx.quadraticCurveTo(10, 26, 30, 1);
    ctx.quadraticCurveTo(10, 12, -12, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-2, 6); ctx.lineTo(0, 14);
    ctx.moveTo(8, 9); ctx.lineTo(8, 17);
    ctx.moveTo(18, 7); ctx.lineTo(16, 14);
    ctx.stroke();
  } else if (id === 'pepo') {
    ctx.fillStyle = '#B85D51';
    ctx.beginPath();
    ctx.ellipse(10, 11, 19, mood === 'attack' ? 7 : 4.5, -0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#7F1D1D';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, 11); ctx.lineTo(26, 10);
    ctx.stroke();
  } else if (id === 'oiia_cat') {
    if (mood === 'attack' || mood === 'ult') {
      ctx.fillStyle = '#F43F5E';
      ctx.beginPath();
      ctx.ellipse(10, 13, 8, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Cute :3 cat mouth
      ctx.beginPath();
      ctx.arc(5, 11, 5, 0, Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(15, 11, 5, 0, Math.PI);
      ctx.stroke();
    }
  } else if (id === 'sahuron') {
    if (mood === 'attack' || mood === 'ult') {
      ctx.fillStyle = '#141026';
      ctx.beginPath();
      ctx.ellipse(5, 14, 11, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(-6, 13); ctx.lineTo(16, 13);
      ctx.stroke();
    }
  } else if (mood === 'attack' || mood === 'ult') {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(0, 7, 20, 10, 4);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 12); ctx.lineTo(20, 12);
    ctx.stroke();
  } else if (mood === 'hurt' || mood === 'ko') {
    ctx.beginPath();
    ctx.arc(10, 17, 6.5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.quadraticCurveTo(10, id === 'chad_x' ? 14 : 17, 21, 11);
    ctx.stroke();
  }

  ctx.restore();
}

export function renderFighter(
  ctx: CanvasRenderingContext2D,
  f: FighterState,
  pose: SkeletonPose
): void {
  const def = FIGHTERS[f.id];
  const pal = def.palette;
  const wDef = WEAPONS[f.weaponId];
  const mood = getFaceMood(f);
  const s = pose.scale * (def.body?.heightScale ?? 1.0);
  const lm = getLimbWidthMult(def);
  const phase = f.stateFrame + f.slot * 17;

  ctx.save();

  // Golden Pepe / Sigma Aura / Rizz-full glow
  if (f.goldenTimer > 0) {
    ctx.shadowColor = '#FDE047';
    ctx.shadowBlur = 30;
  } else if (f.sigmaTimer > 0) {
    ctx.shadowColor = '#A855F7';
    ctx.shadowBlur = 34;
  } else if (f.rizz >= f.maxRizz) {
    ctx.shadowColor = pal.aura;
    ctx.shadowBlur = 18;
  }

  // OIIA spin blur rings
  if (f.spinAngle !== 0) {
    ctx.save();
    ctx.translate(pose.pelvis.x, pose.pelvis.y - 20 * s);
    ctx.strokeStyle = '#22D3EE';
    ctx.lineWidth = 9;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.ellipse(0, 0, 102 * s, 28 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#EC4899';
    ctx.beginPath();
    ctx.ellipse(0, 0, 78 * s, 19 * s, 0.32, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  const isFlashing = f.flashTimer > 0 && f.flashTimer % 2 === 1;
  const skinCol = isFlashing ? '#FFFFFF' : f.goldenTimer > 0 ? '#FDE047' : pal.skin;
  const skinShade = isFlashing ? '#FFE047' : f.goldenTimer > 0 ? '#D97706' : pal.skinShade;
  const outfitCol = isFlashing ? '#FFFFFF' : f.goldenTimer > 0 ? '#F59E0B' : pal.outfitMain;
  const shadeCol = isFlashing ? '#FFE047' : f.goldenTimer > 0 ? '#B45309' : pal.outfitShade;
  const rimCol = f.id === 'chad_x' ? '#C084FC' : '#FFFFFF';
  const handWrap = f.id === 'nooby' || f.id === 'cheemso' ? '#F8FAFC' : null;

  // Flowing back accessories (tail / scarf / cape / wings / poptart / stonks arrow)
  const sp = def.headSpec;
  if (f.id === 'cheemso' || sp?.tail === 'shiba') drawAnimalTail(ctx, pose.pelvis, f.facing, s, 'shiba', phase);
  if (f.id === 'oiia_cat' || sp?.tail === 'cat') drawAnimalTail(ctx, pose.pelvis, f.facing, s, 'cat', phase);
  if (sp?.tail === 'bunny') {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(pose.pelvis.x - f.facing * 20 * s, pose.pelvis.y + 2 * s, 11 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (sp?.tail === 'raccoon') {
    drawFlowingRibbon(ctx, pose.pelvis, f.facing, s, 52, 14, '#475569', '#0F172A', phase, 0.25);
  } else if (sp?.tail === 'lightning') {
    ctx.save();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 10 * s;
    ctx.beginPath();
    ctx.moveTo(pose.pelvis.x - f.facing * 8 * s, pose.pelvis.y);
    ctx.lineTo(pose.pelvis.x - f.facing * 32 * s, pose.pelvis.y - 16 * s);
    ctx.lineTo(pose.pelvis.x - f.facing * 24 * s, pose.pelvis.y - 34 * s);
    ctx.lineTo(pose.pelvis.x - f.facing * 48 * s, pose.pelvis.y - 50 * s);
    ctx.stroke();
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 6 * s;
    ctx.stroke();
    ctx.restore();
  }
  if (sp?.prop === 'twin_katana') {
    ctx.save();
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 6 * s;
    ctx.beginPath();
    ctx.moveTo(pose.torso.x - f.facing * 18 * s, pose.torso.y - 24 * s);
    ctx.lineTo(pose.pelvis.x + f.facing * 14 * s, pose.pelvis.y + 6 * s);
    ctx.stroke();
    ctx.restore();
  } else if (sp?.prop === 'bongo_waist') {
    ctx.save();
    ctx.fillStyle = '#D97706';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(pose.pelvis.x + f.facing * 6 * s, pose.pelvis.y - 12 * s, 26 * s, 18 * s, 6 * s);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  if (sp?.prop === 'cape_red') {
    drawFlowingRibbon(ctx, { x: pose.torso.x - f.facing * 10 * s, y: pose.torso.y + 8 * s }, f.facing, s, 84, 24, '#DC2626', '#FACC15', phase, 0.55);
  } else if (sp?.prop === 'scarf_green') {
    drawFlowingRibbon(ctx, { x: pose.torso.x - f.facing * 8 * s, y: pose.torso.y + 6 * s }, f.facing, s, 58, 10, '#10B981', '#FEF08A', phase, 0.25);
  } else if (sp?.prop === 'wings') {
    ctx.save();
    ctx.translate(pose.torso.x, pose.torso.y + 12 * s);
    ctx.fillStyle = '#4D7C0F';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(0, -6 * s);
    ctx.lineTo(-f.facing * 56 * s, -22 * s);
    ctx.lineTo(-f.facing * 48 * s, 14 * s);
    ctx.lineTo(0, 14 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (sp?.prop === 'rainbow_poptart') {
    drawFlowingRibbon(ctx, pose.pelvis, f.facing, s, 72, 22, '#EC4899', '#22D3EE', phase, 0.08);
  } else if (sp?.prop === 'stonks_arrow') {
    ctx.save();
    ctx.strokeStyle = '#22C55E';
    ctx.lineWidth = 8 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pose.pelvis.x - f.facing * 36 * s, pose.pelvis.y + 20 * s);
    ctx.lineTo(pose.torso.x - f.facing * 20 * s, pose.torso.y - 40 * s);
    ctx.stroke();
    ctx.restore();
  } else if (sp?.prop === 'tutu') {
    ctx.save();
    ctx.translate(pose.pelvis.x, pose.pelvis.y + 2 * s);
    ctx.fillStyle = '#F472B6';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 38 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (sp?.prop === 'fire_aura') {
    ctx.save();
    ctx.fillStyle = 'rgba(249, 115, 22, 0.55)';
    for (let i = -1; i <= 1; i++) {
      const fh = 32 + Math.sin(phase * 0.35 + i) * 10;
      ctx.beginPath();
      ctx.ellipse(f.x + i * 24 * s, f.y - 16 * s, 14 * s, fh * s, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  if (f.id === 'trollo') {
    drawFlowingRibbon(ctx, pose.pelvis, f.facing, s, 44, 13, '#18181B', '#FACC15', phase, 0.6);
  }
  if (f.id === 'chad_x') {
    drawFlowingRibbon(ctx, { x: pose.torso.x - f.facing * 8 * s, y: pose.torso.y + 6 * s }, f.facing, s, 68, 12, '#4C1D95', '#E879F9', phase, 0.18);
  }
  if (f.id === 'sahuron') {
    drawFlowingRibbon(ctx, { x: pose.torso.x - f.facing * 6 * s, y: pose.torso.y + 8 * s }, f.facing, s, 56, 10, '#7C2D12', '#FDBA74', phase, 0.28);
  }

  // === BACK LEG (L) ===
  drawTaperedLimb(ctx, pose.hipL, pose.kneeL, 12.5 * s * lm, 9.8 * s * lm, shadeCol, '#0F0A1E', null);
  drawTaperedLimb(ctx, pose.kneeL, pose.footL, 9.8 * s * lm, 7.6 * s * lm, shadeCol, '#0F0A1E', null);
  drawFlaredCuff(ctx, pose.footL, pose.kneeL, 16 * s * lm, shadeCol, pal.outfitAccent);
  drawMartialShoe(ctx, pose.footL, f.facing, s, pal.shoe, pal.outfitAccent);

  // === BACK ARM (L) + OFFHAND ===
  drawTaperedLimb(ctx, pose.shoulderL, pose.elbowL, 9.8 * s * lm, 7.8 * s * lm, shadeCol, '#0F0A1E', null);
  drawTaperedLimb(ctx, pose.elbowL, pose.handL, 7.8 * s * lm, 6.2 * s * lm, skinCol, skinShade, null);
  drawFlaredCuff(ctx, pose.elbowL, pose.shoulderL, 14 * s * lm, shadeCol, pal.outfitAccent);
  if (wDef.dualWield) {
    drawWeaponSegment(ctx, pose.offhandBase, pose.offhandTip, f.weaponId, s, -f.spinAngle);
  }
  drawHandFist(ctx, pose.handL, s, skinCol, handWrap);

  // === DISTINCT SCULPTED BODY / TORSO ===
  if (def.body) {
    drawCustomBody(ctx, f, pose, def.body, outfitCol, shadeCol, skinCol);
  } else {
    drawSculptedTorso(ctx, f, pose, outfitCol, shadeCol, skinCol);
  }

  // === FRONT LEG (R) ===
  drawTaperedLimb(ctx, pose.hipR, pose.kneeR, 13.5 * s * lm, 10.5 * s * lm, outfitCol, shadeCol, rimCol);
  drawTaperedLimb(ctx, pose.kneeR, pose.footR, 10.5 * s * lm, 8.2 * s * lm, outfitCol, shadeCol, rimCol);
  drawFlaredCuff(ctx, pose.footR, pose.kneeR, 17 * s * lm, outfitCol, pal.outfitAccent);
  drawMartialShoe(ctx, pose.footR, f.facing, s, pal.shoe, pal.outfitAccent);

  // Nooby headband tails behind head
  if (f.id === 'nooby') {
    drawFlowingRibbon(ctx, { x: pose.head.x - f.facing * 20 * s, y: pose.head.y - 12 * s }, f.facing, s, 50, 9, '#E11D48', '#FDA4AF', phase, 0.14);
  }

  // === HEAD ===
  ctx.save();
  ctx.translate(pose.head.x, pose.head.y);
  ctx.rotate(pose.headAngle);
  const spinScaleX = f.spinAngle !== 0 ? Math.cos(f.spinAngle) : 1;
  ctx.scale(f.facing * s * (Math.abs(spinScaleX) < 0.2 ? 0.2 * Math.sign(spinScaleX || 1) : spinScaleX), s);
  drawMemeHead(ctx, f.id, mood, 30);
  ctx.restore();

  // === FRONT ARM (R) + PRIMARY WEAPON ===
  drawTaperedLimb(ctx, pose.shoulderR, pose.elbowR, 10.6 * s * lm, 8.4 * s * lm, outfitCol, shadeCol, rimCol);
  drawTaperedLimb(ctx, pose.elbowR, pose.handR, 8.4 * s * lm, 6.8 * s * lm, skinCol, skinShade, '#FFFFFF');
  drawFlaredCuff(ctx, pose.elbowR, pose.shoulderR, 15 * s * lm, outfitCol, pal.outfitAccent);
  drawWeaponSegment(ctx, pose.weaponBase, pose.weaponTip, f.weaponId, s, f.spinAngle);
  drawHandFist(ctx, pose.handR, s, skinCol, handWrap);

  // Block energy shield
  if (f.state === 'block' || f.state === 'block_low') {
    ctx.save();
    ctx.translate(pose.torso.x + f.facing * 38 * s, pose.torso.y + (f.state === 'block_low' ? 32 * s : 6 * s));
    const shGrad = ctx.createRadialGradient(0, 0, 6, 0, 0, 56 * s);
    shGrad.addColorStop(0, 'rgba(186, 230, 253, 0.5)');
    shGrad.addColorStop(1, 'rgba(56, 189, 248, 0.08)');
    ctx.fillStyle = shGrad;
    ctx.strokeStyle = '#38BDF8';
    ctx.shadowColor = '#38BDF8';
    ctx.shadowBlur = 12;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 15 * s, 56 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();
  }

  // Slowed aura ring
  if (f.slowTimer > 0) {
    ctx.save();
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(pose.torso.x, pose.torso.y, 60 * s, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Guard break stars
  if (f.state === 'guard_break') {
    for (let i = 0; i < 3; i++) {
      const a = f.stateFrame * 0.16 + (i * Math.PI * 2) / 3;
      const sx = pose.head.x + Math.cos(a) * 34 * s;
      const sy = pose.head.y - 46 * s + Math.sin(a) * 10 * s;
      ctx.fillStyle = '#FFE047';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, 6.5 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Ki / Aura Charge roaring vertical comic flames (hold 2I)
  if (f.state === 'charge') {
    ctx.save();
    ctx.translate(f.x, f.y);
    const pulse = Math.sin(phase * 0.45) * 14;
    const fg = ctx.createLinearGradient(0, 10, 0, -230 - pulse);
    fg.addColorStop(0, pal.aura + 'EE');
    fg.addColorStop(0.55, '#FFFFFFAA');
    fg.addColorStop(1, 'transparent');
    ctx.fillStyle = fg;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(-64 * s, 4);
    ctx.quadraticCurveTo(-48 * s, -120 * s, -14 * s, -225 * s - pulse);
    ctx.lineTo(0, -185 * s);
    ctx.lineTo(14 * s, -235 * s + pulse * 0.6);
    ctx.quadraticCurveTo(50 * s, -120 * s, 64 * s, 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 56 * s + pulse * 0.5, 14 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Super Dash comet aura cone
  if (f.state === 'super_dash') {
    ctx.save();
    ctx.translate(pose.torso.x, pose.torso.y);
    const ang = Math.atan2(f.vy, f.vx || f.facing);
    ctx.rotate(ang);
    const cg = ctx.createLinearGradient(50, 0, -120, 0);
    cg.addColorStop(0, '#FFFFFFEE');
    cg.addColorStop(0.4, pal.aura + 'CC');
    cg.addColorStop(1, 'transparent');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(58 * s, 0);
    ctx.lineTo(-108 * s, -54 * s);
    ctx.lineTo(-82 * s, 0);
    ctx.lineTo(-108 * s, 54 * s);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Rising aura sparks when Rizz == 100%
  if (f.rizz >= f.maxRizz && f.state !== 'ko') {
    for (let i = 0; i < 5; i++) {
      const t = (phase * 0.04 + i * 0.2) % 1;
      const px = f.x + Math.sin(phase * 0.1 + i * 2.1) * 38 * s;
      const py = f.y - t * 185 * s;
      ctx.fillStyle = pal.aura;
      ctx.globalAlpha = (1 - t) * 0.8;
      ctx.beginPath();
      ctx.arc(px, py, (4 + (1 - t) * 4) * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}
