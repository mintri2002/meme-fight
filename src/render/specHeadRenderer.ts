import type { FaceMood, FighterDef, HeadSpec } from '../data/types.ts';

const INK = '#141026';

// Clean, uncluttered, high-recognition comic head renderer driven by declarative HeadSpec.
// Optimized for both live combat AND fast 50-portrait menu rendering (no heavy shadowBlur).
export function drawSpecHead(
  ctx: CanvasRenderingContext2D,
  def: FighterDef,
  spec: HeadSpec,
  mood: FaceMood,
  radius = 30
): void {
  const isUncanny = Boolean(spec.uncannyMode && (mood === 'ult' || mood === 'hurt' || mood === 'ko'));
  const skin = isUncanny ? '#D4D4D8' : spec.monoComic ? '#FFFFFF' : def.palette.skin;
  const shade = isUncanny ? '#27272A' : spec.monoComic ? '#D4D4D8' : def.palette.skinShade;
  const hair = spec.hairColor ?? '#1E1B4B';
  const r = radius;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // === BACK EARS / SILHOUETTE EXTRAS ===
  if (spec.baseShape === 'cat' || spec.hairOrHat === 'tuft_ears') {
    const isFloppa = spec.hairOrHat === 'tuft_ears';
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.8;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 6, -r + 4);
      ctx.lineTo(side * (isFloppa ? 29 : 25), -r - (isFloppa ? 18 : 14));
      ctx.lineTo(side * 24, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Inner pink ear
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.moveTo(side * 10, -r + 7);
      ctx.lineTo(side * 22, -r - 7);
      ctx.lineTo(side * 20, -14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = skin;
      // Caracal dark ear tufts for Big Floppa
      if (isFloppa) {
        ctx.fillStyle = '#141026';
        ctx.beginPath();
        ctx.moveTo(side * 28, -r - 17);
        ctx.lineTo(side * 38, -r - 28);
        ctx.lineTo(side * 24, -r - 12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = skin;
      }
    }
  } else if (spec.baseShape === 'dog') {
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.8;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 8, -r + 4);
      ctx.lineTo(side * 28, -r - 14);
      ctx.lineTo(side * 26, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (spec.baseShape === 'bunny') {
    // Iconic tall bunny ears (Thỏ Bảy Màu)
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.8;
    for (const [ex, tilt] of [[-12, -0.14], [10, 0.1]] as const) {
      ctx.save();
      ctx.translate(ex, -r + 2);
      ctx.rotate(tilt);
      ctx.beginPath();
      ctx.ellipse(0, -24, 9, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FDA4AF';
      ctx.beginPath();
      ctx.ellipse(0, -22, 4.5, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.restore();
    }
  } else if (spec.baseShape === 'panda') {
    ctx.fillStyle = '#141026';
    for (const ex of [-22, 22]) {
      ctx.beginPath();
      ctx.arc(ex, -24, 11, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (spec.baseShape === 'ogre') {
    // Shrek trumpet ears
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 20, -10);
      ctx.lineTo(side * 38, -22);
      ctx.lineTo(side * 34, -10);
      ctx.lineTo(side * 22, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (spec.baseShape === 'hippo' || spec.hairOrHat === 'plush_ears') {
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    for (const ex of [-20, 20]) {
      ctx.beginPath();
      ctx.arc(ex, -24, spec.baseShape === 'hippo' ? 8 : 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (spec.baseShape === 'shark') {
    // Dorsal fin
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(-14, -22);
    ctx.lineTo(-4, -50);
    ctx.lineTo(12, -24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (spec.baseShape === 'pikachu') {
    // Long yellow ears with crisp black tips
    for (const [ex, tilt] of [[-16, -0.35], [14, 0.25]] as const) {
      ctx.save();
      ctx.translate(ex, -r + 6);
      ctx.rotate(tilt);
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(0, -20, 8, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#09090B';
      ctx.beginPath();
      ctx.arc(0, -34, 7.5, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  } else if (spec.baseShape === 'raccoon') {
    ctx.fillStyle = '#64748B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    for (const ex of [-20, 20]) {
      ctx.beginPath();
      ctx.arc(ex, -22, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (spec.baseShape === 'pig') {
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 12, -22);
      ctx.lineTo(side * 30, -34);
      ctx.lineTo(side * 28, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (spec.baseShape === 'tree') {
    // Leafy forest crown (Brr Brr Patapim)
    ctx.fillStyle = '#65A30D';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(-18, -28, 13, 0, Math.PI * 2);
    ctx.arc(0, -34, 16, 0, Math.PI * 2);
    ctx.arc(20, -26, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // === MAIN HEAD SILHOUETTE ===
  ctx.fillStyle = skin;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  switch (spec.baseShape) {
    case 'shark':
      ctx.moveTo(-26, -24);
      ctx.quadraticCurveTo(10, -28, 36, 4);
      ctx.quadraticCurveTo(10, 26, -24, 22);
      ctx.closePath();
      break;
    case 'croc':
      ctx.roundRect(-24, -22, 62, 38, 12);
      break;
    case 'cup':
      // Coffee mug shape (Ballerina Cappuccina)
      ctx.moveTo(-26, -20);
      ctx.lineTo(26, -20);
      ctx.lineTo(20, 24);
      ctx.lineTo(-20, 24);
      ctx.closePath();
      break;
    case 'hippo':
      ctx.ellipse(4, 2, r * 1.18, r * 0.9, 0, 0, Math.PI * 2);
      break;
    case 'sponge':
      ctx.roundRect(-27, -28, 54, 54, 8);
      break;
    case 'frog':
      ctx.ellipse(2, 2, r * 1.16, r * 0.84, 0, 0, Math.PI * 2);
      break;
    case 'jaw':
      ctx.moveTo(-23, -28);
      ctx.lineTo(25, -28);
      ctx.lineTo(27, 6);
      ctx.lineTo(17, 27);
      ctx.lineTo(-6, 28);
      ctx.lineTo(-23, 15);
      ctx.closePath();
      break;
    case 'toilet':
      // Porcelain bowl peeking beneath head
      ctx.fillStyle = '#FFFFFF';
      ctx.roundRect(-28, 6, 56, 26, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.ellipse(0, -4, 23, 25, 0, 0, Math.PI * 2);
      break;
    case 'banana_head':
      // Yellow banana peel hood framing crying cat face
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.ellipse(0, -2, 34, 38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(2, 0, 23, 22, 0, 0, Math.PI * 2);
      break;
    case 'capybara':
      ctx.roundRect(-26, -20, 60, 42, 16);
      break;
    case 'homer':
      ctx.roundRect(-24, -36, 48, 64, 22);
      break;
    case 'tree':
      ctx.roundRect(-24, -28, 48, 56, 12);
      break;
    default:
      ctx.ellipse(0, 0, r * 1.02, r * 0.95, 0, 0, Math.PI * 2);
      break;
  }
  ctx.fill();

  // Simple cel shadow crescent
  ctx.save();
  ctx.clip();
  ctx.fillStyle = shade;
  ctx.globalAlpha = 0.42;
  ctx.fillRect(-40, 10, 90, 32);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.stroke();

  // === SIGNATURE BASE MARKINGS ===
  if (spec.baseShape === 'cup') {
    // White milk foam top + mug handle
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(-14, -22, 11, Math.PI, 0);
    ctx.arc(0, -25, 13, Math.PI, 0);
    ctx.arc(14, -22, 11, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-28, 0, 10, Math.PI * 0.45, Math.PI * 1.55);
    ctx.stroke();
  } else if (spec.baseShape === 'penguin') {
    // White belly face mask
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(6, 4, 20, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.baseShape === 'dog') {
    // Cream Shiba snout
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.ellipse(13, 10, 15, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(22, 6, 5, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.baseShape === 'hippo') {
    ctx.fillStyle = '#F9A8D4';
    ctx.beginPath();
    ctx.ellipse(12, 10, 18, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(10, 6, 2.5, 0, Math.PI * 2);
    ctx.arc(22, 6, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.baseShape === 'sponge') {
    ctx.fillStyle = '#CA8A04';
    for (const [hx, hy, hr] of [[-18, -14, 4.5], [-16, 12, 3.5], [19, 14, 4], [18, -15, 3]]) {
      ctx.beginPath();
      ctx.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (spec.baseShape === 'panda') {
    ctx.fillStyle = '#141026';
    ctx.beginPath();
    ctx.ellipse(0, -6, 9, 6, -0.2, 0, Math.PI * 2);
    ctx.ellipse(17, -6, 9, 6, 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.baseShape === 'frog') {
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(-2, -21, 11, Math.PI, 0);
    ctx.arc(16, -20, 11, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
  } else if (spec.baseShape === 'raccoon') {
    // Classic bandit eye mask
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.ellipse(8, -6, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.baseShape === 'pikachu') {
    // Iconic red electric cheeks
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(-8, 7, 7, 0, Math.PI * 2);
    ctx.arc(23, 7, 6.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.baseShape === 'tree') {
    // Long surreal nose
    ctx.fillStyle = '#92400E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(14, -4, 24, 11, 5);
    ctx.fill();
    ctx.stroke();
  }

  // === HAIR & HATS (clean silhouettes) ===
  ctx.fillStyle = hair;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  switch (spec.hairOrHat) {
    case 'pompadour':
    case 'blonde_slick':
      ctx.beginPath();
      ctx.moveTo(-26, -12);
      ctx.lineTo(-27, -34);
      ctx.quadraticCurveTo(4, -48, 31, -22);
      ctx.lineTo(22, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'short_blonde':
    case 'morty_curl':
    case 'ginger_part':
      ctx.beginPath();
      ctx.arc(0, -14, 29, Math.PI * 0.95, Math.PI * 2.05);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'blonde_pigtails':
    case 'brown_bangs':
    case 'bob_clip':
      ctx.beginPath();
      ctx.arc(0, -10, 30, Math.PI * 0.85, Math.PI * 2.15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (spec.hairOrHat === 'bob_clip') {
        ctx.fillStyle = '#FDE047';
        ctx.fillRect(10, -24, 12, 6);
      }
      break;
    case 'beanie':
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.arc(0, -12, 30, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(-31, -18, 62, 10);
      ctx.strokeRect(-31, -18, 62, 10);
      break;
    case 'white_wig':
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-18, -8, 13, 0, Math.PI * 2);
      ctx.arc(0, -22, 18, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      break;
    case 'crown_cap':
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(-22, -22);
      ctx.lineTo(-16, -42);
      ctx.lineTo(-4, -30);
      ctx.lineTo(6, -46);
      ctx.lineTo(16, -30);
      ctx.lineTo(24, -40);
      ctx.lineTo(22, -22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'bowler_hat':
      ctx.fillStyle = '#292524';
      ctx.fillRect(-32, -22, 64, 7);
      ctx.strokeRect(-32, -22, 64, 7);
      ctx.beginPath();
      ctx.arc(0, -22, 18, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      break;
    case 'balding_grey':
    case 'balding_dark':
      ctx.beginPath();
      ctx.arc(-22, -8, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(20, -12, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'tutu_bun':
      ctx.beginPath();
      ctx.arc(-6, -39, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case 'mushroom_cap':
      // Giant white-spotted mushroom cap (Smurf Cat)
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, -18, 36, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3B82F6';
      ctx.beginPath(); ctx.arc(-14, -34, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(12, -32, 7, 0, Math.PI * 2); ctx.fill();
      break;
    case 'heisenberg_hat':
      // Black porkpie hat
      ctx.fillStyle = '#09090B';
      ctx.fillRect(-34, -22, 68, 8);
      ctx.strokeRect(-34, -22, 68, 8);
      ctx.fillRect(-20, -40, 40, 18);
      ctx.strokeRect(-20, -40, 40, 18);
      // Goatee
      ctx.fillRect(0, 18, 16, 8);
      break;
    case 'anya_cones':
      // Pink anime bob + iconic black-gold cone hair clips
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.arc(0, -10, 30, Math.PI * 0.85, Math.PI * 2.15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (const cx of [-18, 18]) {
        ctx.fillStyle = '#09090B';
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx - 7, -24);
        ctx.lineTo(cx, -44);
        ctx.lineTo(cx + 7, -24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      break;
    case 'dreads':
      ctx.fillStyle = '#09090B';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.roundRect(i * 10 - 4, -36, 8, 26, 4);
        ctx.fill();
      }
      break;
    case 'emo_swoop':
      ctx.fillStyle = '#09090B';
      ctx.beginPath();
      ctx.moveTo(-28, -14);
      ctx.quadraticCurveTo(0, -46, 30, -8);
      ctx.lineTo(6, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'ninja_wrap':
      ctx.fillStyle = '#09090B';
      ctx.fillRect(-30, -18, 60, 14);
      ctx.fillStyle = '#F97316';
      ctx.fillRect(-30, -13, 60, 4);
      break;
    case 'sombrero':
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.ellipse(0, -20, 42, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(0, -20, 18, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      break;
    case 'homer_squiggles':
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-4, -36, 6, Math.PI, 0);
      ctx.arc(6, -36, 6, Math.PI, 0);
      ctx.stroke();
      break;
    case 'yuzu_orange':
      // Cute orange sitting on Capybara's head
      ctx.fillStyle = '#FB923C';
      ctx.beginPath();
      ctx.arc(4, -30, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(9, -41, 5, 3, -0.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'jerry_buddy':
      // Tiny brown Jerry mouse perched smugly on Tom's head!
      ctx.fillStyle = '#B45309';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(-4, -44, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(10, -44, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(3, -34, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(6, -35, 2, 0, Math.PI * 2); ctx.fill();
      break;
    default:
      break;
  }

  // === EYES ===
  if (mood === 'ko') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.8;
    for (const ex of [0, 16]) {
      ctx.beginPath();
      ctx.moveTo(ex - 5, -10); ctx.lineTo(ex + 5, 0);
      ctx.moveTo(ex + 5, -10); ctx.lineTo(ex - 5, 0);
      ctx.stroke();
    }
  } else if (mood === 'hurt') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(-4, -9); ctx.lineTo(4, -4); ctx.lineTo(-4, 1);
    ctx.moveTo(20, -9); ctx.lineTo(12, -4); ctx.lineTo(20, 1);
    ctx.stroke();
  } else if (spec.eyeStyle === 'red_laser') {
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(2, -6, 6, 0, Math.PI * 2);
    ctx.arc(17, -6, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(2, -6, 2.5, 0, Math.PI * 2);
    ctx.arc(17, -6, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.eyeStyle === 'shades') {
    ctx.fillStyle = '#09090B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.fillRect(-8, -12, 16, 10);
    ctx.fillRect(10, -12, 17, 10);
    ctx.fillRect(7, -9, 4, 3);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-5, -10); ctx.lineTo(-1, -4);
    ctx.moveTo(13, -10); ctx.lineTo(17, -4);
    ctx.stroke();
  } else if (spec.eyeStyle === 'glasses_thick') {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -6, 8.5, 0, Math.PI * 2);
    ctx.arc(18, -6, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(2, -6, 3, 0, Math.PI * 2);
    ctx.arc(19, -6, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.eyeStyle === 'closed_chill') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-4, -5); ctx.quadraticCurveTo(2, -10, 7, -5);
    ctx.moveTo(12, -5); ctx.quadraticCurveTo(18, -10, 23, -5);
    ctx.stroke();
  } else if (spec.eyeStyle === 'teary_big') {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -6, 8, 0, Math.PI * 2);
    ctx.arc(17, -6, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(1, -5, 5.2, 0, Math.PI * 2);
    ctx.arc(18, -5, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-1, -7.5, 2.2, 0, Math.PI * 2);
    ctx.arc(16, -7.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
    // Blue tear drop
    ctx.fillStyle = '#60A5FA';
    ctx.beginPath();
    ctx.arc(1, 5, 3.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.eyeStyle === 'wide_stare' || spec.eyeStyle === 'sparkle') {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -6, 7.2, 0, Math.PI * 2);
    ctx.arc(17, -6, 7.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = mood === 'ult' ? def.palette.aura : INK;
    ctx.beginPath();
    ctx.arc(2, -6, 3.4, 0, Math.PI * 2);
    ctx.arc(19, -6, 3.4, 0, Math.PI * 2);
    ctx.fill();
    if (spec.eyeStyle === 'sparkle') {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0.5, -7.5, 1.8, 0, Math.PI * 2);
      ctx.arc(17.5, -7.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Crisp dot / side_eye / deadpan / grumpy / squint
    const px = spec.eyeStyle === 'side_eye' ? 3 : 1;
    ctx.fillStyle = spec.baseShape === 'panda' ? '#FFFFFF' : INK;
    if (spec.eyeStyle === 'squint_smug' || spec.eyeStyle === 'deadpan') {
      ctx.fillRect(-4 + px, -8, 10, 4);
      ctx.fillRect(12 + px, -8, 10, 4);
    } else {
      ctx.beginPath();
      ctx.arc(0 + px, -6, 4.2, 0, Math.PI * 2);
      ctx.arc(16 + px, -6, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (spec.eyeStyle === 'grumpy' || mood === 'attack' || mood === 'ult') {
      ctx.strokeStyle = spec.eyeStyle === 'white_brows' ? '#FFFFFF' : INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-6, -15); ctx.lineTo(7, -10);
      ctx.moveTo(23, -15); ctx.lineTo(10, -10);
      ctx.stroke();
    }
  }

  // White brows for Harold/Gavin
  if (spec.eyeStyle === 'white_brows') {
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-6, -14); ctx.lineTo(6, -16);
    ctx.moveTo(11, -16); ctx.lineTo(23, -14);
    ctx.stroke();
  }

  // === MOUTHS ===
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  switch (spec.mouthStyle) {
    case 'pop_o':
      ctx.fillStyle = '#141026';
      ctx.beginPath();
      ctx.ellipse(10, 12, mood === 'attack' ? 12 : 8, mood === 'attack' ? 13 : 9, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'hippo_chomp':
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.roundRect(-2, 10, 28, 14, 6);
      ctx.fill();
      ctx.stroke();
      break;
    case 'beak':
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.moveTo(18, -2);
      ctx.lineTo(38, 6);
      ctx.lineTo(18, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'shark_teeth':
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(4, 10);
      ctx.lineTo(30, 8);
      ctx.lineTo(22, 18);
      ctx.lineTo(8, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'cat_3':
      ctx.beginPath();
      ctx.arc(5, 10, 5, 0, Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(15, 10, 5, 0, Math.PI);
      ctx.stroke();
      break;
    case 'teeth_big':
    case 'yao_laugh':
    case 'braces':
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(-2, 7, 23, 11, 4);
      ctx.fill();
      ctx.stroke();
      if (spec.mouthStyle === 'braces') {
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-2, 12); ctx.lineTo(21, 12);
        ctx.stroke();
      }
      break;
    case 'buck_teeth':
      ctx.beginPath();
      ctx.arc(8, 8, 9, 0.1, Math.PI - 0.1);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(3, 13, 5, 6);
      ctx.fillRect(10, 13, 5, 6);
      ctx.strokeRect(3, 13, 5, 6);
      ctx.strokeRect(10, 13, 5, 6);
      break;
    case 'frown':
      ctx.beginPath();
      ctx.arc(10, 18, 7, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      break;
    case 'polite_wide':
      ctx.beginPath();
      ctx.moveTo(-8, 12);
      ctx.lineTo(24, 12);
      ctx.stroke();
      break;
    case 'homer_muzzle':
      ctx.fillStyle = '#D6B89C';
      ctx.beginPath();
      ctx.ellipse(10, 12, 20, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-2, 13);
      ctx.lineTo(20, 13);
      ctx.stroke();
      break;
    case 'pig_snout':
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.ellipse(12, 8, 14, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.arc(8, 8, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(16, 8, 2.5, 0, Math.PI * 2); ctx.fill();
      break;
    case 'surprised_o':
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.ellipse(10, 12, 7, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case 'heh_smug':
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-2, 10);
      ctx.quadraticCurveTo(10, 18, 20, 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'awkward':
      ctx.beginPath();
      ctx.moveTo(-1, 12);
      ctx.lineTo(20, 12);
      ctx.stroke();
      break;
    default:
      ctx.beginPath();
      ctx.moveTo(0, 12);
      ctx.quadraticCurveTo(10, 17, 20, 10);
      ctx.stroke();
      break;
  }

  ctx.restore();
}
