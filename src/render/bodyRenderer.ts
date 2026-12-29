import { FIGHTERS } from '../data/fighters.ts';
import type { BodySpec, FighterDef, FighterState, SkeletonPose } from '../data/types.ts';

const INK = '#141026';

export function getLimbWidthMult(def: FighterDef): number {
  const b = def.body;
  if (!b) return 1.0;
  if (b.limbMult !== undefined) return b.limbMult;
  switch (b.shape) {
    case 'buff': return 1.24;
    case 'chubby': return 1.2;
    case 'tree_stump': return 1.22;
    case 'penguin_oval': return 1.18;
    case 'slim': return 0.88;
    case 'compact': return 0.92;
    default: return 1.0;
  }
}

export function drawCustomBody(
  ctx: CanvasRenderingContext2D,
  f: FighterState,
  pose: SkeletonPose,
  body: BodySpec,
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
  const halfL = len * 0.56;
  const em = body.emblemColor ?? pal.outfitAccent;

  ctx.save();
  ctx.translate(midX, midY);
  ctx.rotate(pose.bodyAngle);
  ctx.scale(f.facing, 1);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // === DISTINCT BODY SILHOUETTE PATH ===
  const traceShape = () => {
    ctx.beginPath();
    switch (body.shape) {
      case 'buff':
        // Broad heroic chest tapering to tight waist
        ctx.moveTo(-36 * s, -halfL);
        ctx.quadraticCurveTo(0, -halfL - 12 * s, 36 * s, -halfL);
        ctx.lineTo(22 * s, halfL);
        ctx.quadraticCurveTo(0, halfL + 7 * s, -22 * s, halfL);
        ctx.closePath();
        break;
      case 'chubby':
        // Wide round comfy belly
        ctx.ellipse(3 * s, 4 * s, 32 * s, halfL + 6 * s, 0, 0, Math.PI * 2);
        break;
      case 'slim':
        ctx.moveTo(-21 * s, -halfL);
        ctx.quadraticCurveTo(0, -halfL - 7 * s, 21 * s, -halfL);
        ctx.lineTo(15 * s, halfL);
        ctx.quadraticCurveTo(0, halfL + 5 * s, -15 * s, halfL);
        ctx.closePath();
        break;
      case 'banana':
        // Curved yellow banana peel body
        ctx.moveTo(-18 * s, -halfL - 4 * s);
        ctx.quadraticCurveTo(-34 * s, 4 * s, -22 * s, halfL + 10 * s);
        ctx.lineTo(22 * s, halfL + 8 * s);
        ctx.quadraticCurveTo(32 * s, 0, 20 * s, -halfL - 4 * s);
        ctx.closePath();
        break;
      case 'sponge_box':
        // Iconic porous yellow square + brown pants
        ctx.roundRect(-27 * s, -halfL - 2 * s, 54 * s, len + 10 * s, 7 * s);
        break;
      case 'poptart':
        // Rectangular frosted Pop-Tart body (Nyan Cat)
        ctx.roundRect(-34 * s, -halfL + 2 * s, 68 * s, len + 2 * s, 10 * s);
        break;
      case 'toilet_tank':
        // White porcelain tank + bowl silhouette
        ctx.roundRect(-28 * s, -halfL - 2 * s, 56 * s, len + 6 * s, 10 * s);
        break;
      case 'tree_stump':
        // Gnarly flared tree trunk (Brr Brr Patapim)
        ctx.moveTo(-28 * s, -halfL);
        ctx.lineTo(28 * s, -halfL);
        ctx.lineTo(36 * s, halfL + 6 * s);
        ctx.lineTo(-36 * s, halfL + 6 * s);
        ctx.closePath();
        break;
      case 'shark_body':
        // Sleek tapered dorsal torso
        ctx.moveTo(-30 * s, -halfL);
        ctx.quadraticCurveTo(4 * s, -halfL - 10 * s, 32 * s, -halfL + 4 * s);
        ctx.lineTo(20 * s, halfL);
        ctx.lineTo(-20 * s, halfL);
        ctx.closePath();
        break;
      case 'penguin_oval':
        // Plump egg-shaped penguin body
        ctx.ellipse(2 * s, 2 * s, 31 * s, halfL + 8 * s, 0, 0, Math.PI * 2);
        break;
      case 'compact':
        ctx.roundRect(-22 * s, -halfL + 2 * s, 44 * s, len + 2 * s, 14 * s);
        break;
      default: // athletic
        ctx.moveTo(-27 * s, -halfL);
        ctx.quadraticCurveTo(0, -halfL - 8 * s, 27 * s, -halfL);
        ctx.lineTo(19 * s, halfL);
        ctx.quadraticCurveTo(0, halfL + 6 * s, -19 * s, halfL);
        ctx.closePath();
        break;
    }
  };

  // Base fill
  traceShape();
  if (body.shape === 'poptart') ctx.fillStyle = '#F472B6';
  else if (body.shape === 'sponge_box') ctx.fillStyle = '#FDE047';
  else if (body.shape === 'toilet_tank') ctx.fillStyle = '#F8FAFC';
  else if (body.shape === 'banana') ctx.fillStyle = '#FACC15';
  else ctx.fillStyle = outfitCol;
  ctx.fill();

  // Clipped costume & texture details
  ctx.save();
  ctx.clip();

  // Cel shadow left/back band
  ctx.fillStyle = shadeCol;
  ctx.globalAlpha = 0.4;
  ctx.fillRect(-44 * s, -halfL - 16 * s, 24 * s, len + 34 * s);
  ctx.globalAlpha = 1;

  // Special shape surface details
  if (body.shape === 'sponge_box') {
    // White shirt stripe + brown pants
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-30 * s, halfL - 18 * s, 60 * s, 10 * s);
    ctx.fillStyle = '#78350F';
    ctx.fillRect(-30 * s, halfL - 8 * s, 60 * s, 20 * s);
    // Red tie
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.moveTo(0, halfL - 18 * s);
    ctx.lineTo(6 * s, halfL - 8 * s);
    ctx.lineTo(0, halfL - 2 * s);
    ctx.lineTo(-6 * s, halfL - 8 * s);
    ctx.closePath();
    ctx.fill();
  } else if (body.shape === 'poptart') {
    // Sprinkles!
    ctx.fillStyle = '#FDE68A';
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 4 * s;
    ctx.strokeRect(-32 * s, -halfL + 4 * s, 64 * s, len - 2 * s);
    const cols = ['#EF4444', '#22D3EE', '#FDE047', '#A855F7', '#4ADE80'];
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = cols[i % cols.length];
      ctx.fillRect((-22 + (i % 3) * 18) * s, (-16 + Math.floor(i / 3) * 14) * s, 7 * s, 4 * s);
    }
  } else if (body.shape === 'toilet_tank') {
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(-30 * s, 2 * s, 60 * s, 6 * s);
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(10 * s, -halfL + 10 * s, 14 * s, 5 * s); // flush handle
  } else if (body.shape === 'tree_stump') {
    ctx.strokeStyle = '#3B2314';
    ctx.lineWidth = 3 * s;
    for (const gx of [-14, 0, 14]) {
      ctx.beginPath();
      ctx.moveTo(gx * s, -halfL);
      ctx.quadraticCurveTo((gx + 5) * s, 0, gx * s, halfL + 6 * s);
      ctx.stroke();
    }
    ctx.fillStyle = '#65A30D';
    ctx.beginPath();
    ctx.arc(-18 * s, halfL, 10 * s, 0, Math.PI * 2);
    ctx.arc(18 * s, halfL - 2 * s, 9 * s, 0, Math.PI * 2);
    ctx.fill();
  } else if (body.shape === 'penguin_oval' || body.shape === 'shark_body') {
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.ellipse(9 * s, 6 * s, 18 * s, halfL, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Outfit-specific clean graphics
    switch (body.outfit) {
      case 'business_suit':
      case 'trench_coat':
        // White shirt V + crisp tie
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(-10 * s, -halfL - 4 * s);
        ctx.lineTo(14 * s, -halfL - 4 * s);
        ctx.lineTo(4 * s, 12 * s);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = em;
        ctx.beginPath();
        ctx.moveTo(2 * s, -halfL + 2 * s);
        ctx.lineTo(7 * s, 6 * s);
        ctx.lineTo(3 * s, 16 * s);
        ctx.lineTo(-2 * s, 6 * s);
        ctx.closePath();
        ctx.fill();
        break;
      case 'hazmat_suit':
        // Yellow lab suit black zipper & dark chest pocket
        ctx.fillStyle = '#18181B';
        ctx.fillRect(0, -halfL, 4 * s, len + 12 * s);
        ctx.fillStyle = '#22D3EE';
        ctx.fillRect(9 * s, -12 * s, 12 * s, 9 * s);
        break;
      case 'chef_coat':
        // Crisp double-breasted chef buttons + red neckerchief
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.moveTo(-10 * s, -halfL);
        ctx.lineTo(14 * s, -halfL);
        ctx.lineTo(2 * s, -halfL + 16 * s);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#18181B';
        for (const by of [-8, 4, 16]) {
          ctx.beginPath();
          ctx.arc(-4 * s, by * s, 2.5 * s, 0, Math.PI * 2);
          ctx.arc(10 * s, by * s, 2.5 * s, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'olympic_tee':
        // Turkey #01 shooting shirt stripe
        ctx.fillStyle = '#EF4444';
        ctx.fillRect(-32 * s, -8 * s, 64 * s, 11 * s);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${Math.round(13 * s)}px "Be Vietnam Pro", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('01', 4 * s, 18 * s);
        break;
      case 'tank_top':
        // Exposed muscular arms/shoulders
        ctx.fillStyle = skinCol;
        ctx.fillRect(-36 * s, -halfL - 2 * s, 14 * s, 24 * s);
        ctx.fillRect(22 * s, -halfL - 2 * s, 14 * s, 24 * s);
        break;
      case 'superhero':
        // Bold chest emblem (yellow 'i' for Incredible / red eagle bar for Homelander)
        ctx.fillStyle = em;
        ctx.beginPath();
        ctx.ellipse(4 * s, -6 * s, 13 * s, 10 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.5 * s;
        ctx.stroke();
        if (f.id === 'mr_incredible') {
          ctx.fillStyle = '#09090B';
          ctx.font = `900 ${Math.round(16 * s)}px "Be Vietnam Pro", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('i', 4 * s, 0);
        }
        break;
      case 'ninja_shinobi':
        // Dark crossed shinobi straps
        ctx.strokeStyle = em;
        ctx.lineWidth = 5 * s;
        ctx.beginPath();
        ctx.moveTo(-24 * s, -halfL + 4 * s);
        ctx.lineTo(24 * s, halfL);
        ctx.moveTo(24 * s, -halfL + 4 * s);
        ctx.lineTo(-24 * s, halfL);
        ctx.stroke();
        break;
      case 'plaid_vest':
        // Clean checkered diagonal pattern
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 4 * s;
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo(-36 * s, i * 16 * s);
          ctx.lineTo(36 * s, (i * 16 + 24) * s);
          ctx.stroke();
        }
        break;
      case 'school_dress':
        // Gold trim + red bow (Anya / Malfoid / Quỳnh)
        ctx.strokeStyle = em;
        ctx.lineWidth = 4 * s;
        ctx.beginPath();
        ctx.moveTo(-22 * s, -halfL + 10 * s);
        ctx.lineTo(22 * s, -halfL + 10 * s);
        ctx.stroke();
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(3 * s, -halfL + 12 * s, 6 * s, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'poncho':
        // Vibrant horizontal fiesta stripes
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(-34 * s, -6 * s, 68 * s, 8 * s);
        ctx.fillStyle = '#22C55E';
        ctx.fillRect(-34 * s, 8 * s, 68 * s, 8 * s);
        break;
      case 'red_coat':
        // Double gold royal buttons
        ctx.fillStyle = '#FACC15';
        for (const by of [-10, 4, 18]) {
          ctx.beginPath();
          ctx.arc(-3 * s, by * s, 3 * s, 0, Math.PI * 2);
          ctx.arc(11 * s, by * s, 3 * s, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'bomber_armor':
        // Metal fuselage plates & hazard stripe
        ctx.fillStyle = '#64748B';
        ctx.fillRect(-30 * s, -12 * s, 60 * s, 10 * s);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(-30 * s, 12 * s, 60 * s, 6 * s);
        break;
      case 'animal_fur':
        // Clean pale belly fur patch
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.ellipse(5 * s, 6 * s, 14 * s, halfL * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'hoodie_drip':
      case 'polo_shirt':
      case 'zen_robe':
      case 'mushroom_tunic':
      case 'martial_gi':
        ctx.strokeStyle = em;
        ctx.lineWidth = 4.5 * s;
        ctx.beginPath();
        ctx.moveTo(-6 * s, -halfL);
        ctx.lineTo(10 * s, halfL);
        ctx.stroke();
        break;
    }
  }
  ctx.restore();

  // Outer crisp comic ink stroke
  traceShape();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.stroke();

  // Clean waist belt (skip for poptart / toilet / banana / penguin)
  if (!['poptart', 'toilet_tank', 'banana', 'penguin_oval'].includes(body.shape)) {
    const bw = body.shape === 'chubby' ? 28 * s : body.shape === 'buff' ? 24 * s : 21 * s;
    ctx.fillStyle = pal.belt;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.roundRect(-bw, halfL - 8 * s, bw * 2, 12 * s, 5 * s);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = em;
    ctx.beginPath();
    ctx.roundRect(-3 * s, halfL - 9 * s, 11 * s, 14 * s, 3 * s);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}
