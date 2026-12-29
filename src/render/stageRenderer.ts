import { STAGES } from '../data/stages.ts';
import { ARENA_HEIGHT, ARENA_WIDTH, FLOOR_Y, type StageId } from '../data/types.ts';

function drawClouds(ctx: CanvasRenderingContext2D, time: number, color: string, alpha: number): void {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 290 + time * (10 + (i % 3) * 4)) % (ARENA_WIDTH + 480)) - 240;
    const cy = 90 + (i % 3) * 52;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 92, 24, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - 42, cy + 8, 56, 18, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 46, cy + 6, 64, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawGodRays(ctx: CanvasRenderingContext2D, color: string, time: number, alpha = 0.08): void {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 4; i++) {
    const x = 140 + i * 320 + Math.sin(time * 0.4 + i) * 40;
    ctx.beginPath();
    ctx.moveTo(x - 60, -80);
    ctx.lineTo(x + 90, -80);
    ctx.lineTo(x + 280, FLOOR_Y + 40);
    ctx.lineTo(x + 60, FLOOR_Y + 40);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawHangingLantern(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  sway: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway);
  ctx.strokeStyle = '#141026';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, 0);
  ctx.stroke();

  const glow = ctx.createRadialGradient(0, 18, 4, 0, 18, 52);
  glow.addColorStop(0, color + 'CC');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 18, 52, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(-14, 0, 28, 34, 11);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#141026';
  ctx.fillRect(-10, -3, 20, 6);
  ctx.fillRect(-10, 31, 20, 6);
  ctx.restore();
}

export function renderStage(
  ctx: CanvasRenderingContext2D,
  stageId: StageId,
  time: number,
  cameraX: number
): void {
  const st = STAGES[stageId];
  const parallax = (cameraX - ARENA_WIDTH * 0.5) * 0.25;

  // Multi-stop sky gradient
  const sky = ctx.createLinearGradient(0, -80, 0, FLOOR_Y);
  sky.addColorStop(0, st.skyTop);
  sky.addColorStop(0.68, st.skyBottom);
  sky.addColorStop(1, st.horizonGlow + 'AA');
  ctx.fillStyle = sky;
  ctx.fillRect(-200, -100, ARENA_WIDTH + 400, FLOOR_Y + 120);

  // Subtle stars on night stages
  if (stageId === 'sahur_street' || stageId === 'mount_sigma' || stageId === 'oiia_disco') {
    ctx.save();
    for (let i = 0; i < 48; i++) {
      const sx = ((i * 197) % (ARENA_WIDTH + 240)) - 120;
      const sy = ((i * 73) % 280) - 20;
      ctx.fillStyle = '#FFFFFF';
      ctx.globalAlpha = 0.28 + 0.55 * Math.abs(Math.sin(time * 2.1 + i));
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3 === 0 ? 2.4 : 1.4), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Horizon celestial orb (sun / moon / disc)
  const orbX = ARENA_WIDTH * 0.5 - parallax * 0.3;
  const orbY = stageId === 'mount_sigma' ? 195 : stageId === 'sahur_street' ? 165 : 240;
  const orbR = stageId === 'bonk_temple' ? 98 : 80;
  const orbGrad = ctx.createRadialGradient(orbX, orbY, 16, orbX, orbY, 270);
  orbGrad.addColorStop(0, st.horizonGlow);
  orbGrad.addColorStop(0.45, st.accentColor + '55');
  orbGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = orbGrad;
  ctx.beginPath();
  ctx.arc(orbX, orbY, 270, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  if (stageId === 'sahur_street') {
    // Glowing crescent moon
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(orbX, orbY, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = st.skyTop;
    ctx.beginPath();
    ctx.arc(orbX + 20, orbY - 12, 46, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = st.horizonGlow;
    ctx.globalAlpha = stageId === 'oiia_disco' ? 0.35 : 0.9;
    ctx.beginPath();
    ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
    ctx.fill();
    // Stylized retro horizon stripes on sun
    if (stageId === 'bonk_temple' || stageId === 'skill_issue_dojo') {
      ctx.fillStyle = st.skyBottom;
      ctx.globalAlpha = 0.25;
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(orbX - orbR, orbY + 14 + i * 16, orbR * 2, 4 + i);
      }
    }
  }
  ctx.restore();

  drawClouds(ctx, time, st.horizonGlow, stageId === 'oiia_disco' ? 0.08 : 0.16);

  // Far parallax layer
  ctx.save();
  ctx.translate(-parallax * 0.4, 0);
  switch (stageId) {
    case 'skill_issue_dojo': {
      ctx.fillStyle = '#261233';
      ctx.beginPath();
      ctx.moveTo(-200, FLOOR_Y);
      ctx.lineTo(120, 320);
      ctx.lineTo(350, 440);
      ctx.lineTo(640, 290);
      ctx.lineTo(930, 430);
      ctx.lineTo(1180, 300);
      ctx.lineTo(1480, FLOOR_Y);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'sad_swamp': {
      ctx.fillStyle = '#0B2F25';
      for (let tx = -80; tx < 1460; tx += 210) {
        ctx.fillRect(tx, 140, 48, FLOOR_Y - 140);
        ctx.beginPath();
        ctx.arc(tx + 24, 150, 120, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'bonk_temple': {
      ctx.fillStyle = '#6B2F08';
      ctx.beginPath();
      ctx.moveTo(-180, FLOOR_Y);
      ctx.lineTo(220, 340);
      ctx.lineTo(540, 420);
      ctx.lineTo(780, 330);
      ctx.lineTo(1120, 410);
      ctx.lineTo(1460, FLOOR_Y);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'mount_sigma': {
      ctx.fillStyle = '#18181B';
      ctx.strokeStyle = '#7E22CE';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-200, FLOOR_Y);
      ctx.lineTo(90, 250);
      ctx.lineTo(300, 390);
      ctx.lineTo(530, 195);
      ctx.lineTo(750, 360);
      ctx.lineTo(1000, 180);
      ctx.lineTo(1220, 330);
      ctx.lineTo(1500, FLOOR_Y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    default:
      break;
  }
  ctx.restore();

  // Mid parallax landmarks layer
  ctx.save();
  ctx.translate(-parallax * 0.72, 0);

  switch (stageId) {
    case 'skill_issue_dojo': {
      // Shoji screen dojo wall
      ctx.fillStyle = '#3F1D2E';
      ctx.strokeStyle = '#141026';
      ctx.lineWidth = 4;
      ctx.fillRect(140, 260, 1000, FLOOR_Y - 260);
      ctx.strokeRect(140, 260, 1000, FLOOR_Y - 260);
      // Warm glowing paper screens
      for (let i = 0; i < 6; i++) {
        const sx = 190 + i * 155;
        const sg = ctx.createLinearGradient(sx, 310, sx, FLOOR_Y - 30);
        sg.addColorStop(0, '#FEF08A');
        sg.addColorStop(1, '#FDBA74');
        ctx.fillStyle = sg;
        ctx.globalAlpha = 0.75;
        ctx.fillRect(sx, 310, 118, FLOOR_Y - 340);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 3;
        ctx.strokeRect(sx, 310, 118, FLOOR_Y - 340);
        ctx.beginPath();
        ctx.moveTo(sx + 59, 310); ctx.lineTo(sx + 59, FLOOR_Y - 30);
        ctx.moveTo(sx, 410); ctx.lineTo(sx + 118, 410);
        ctx.moveTo(sx, 500); ctx.lineTo(sx + 118, 500);
        ctx.stroke();
      }
      // Iconic curved red Torii top beam
      ctx.fillStyle = '#B91C1C';
      ctx.strokeStyle = '#141026';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(80, 215);
      ctx.quadraticCurveTo(640, 245, 1200, 215);
      ctx.lineTo(1180, 265);
      ctx.quadraticCurveTo(640, 275, 100, 265);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Dojo wooden plaque
      ctx.fillStyle = '#1E1B4B';
      ctx.fillRect(505, 224, 270, 42);
      ctx.strokeRect(505, 224, 270, 42);
      ctx.fillStyle = '#FACC15';
      ctx.font = '900 22px "Be Vietnam Pro", "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DOJO SKILL ISSUE', 640, 253);

      // Sakura petals
      for (let i = 0; i < 24; i++) {
        const px = ((i * 173 + time * 42) % (ARENA_WIDTH + 240)) - 120;
        const py = ((i * 97 + time * 26 + Math.sin(time * 2 + i) * 32) % (FLOOR_Y - 40)) + 20;
        ctx.fillStyle = i % 2 === 0 ? '#FDA4AF' : '#FDE68A';
        ctx.beginPath();
        ctx.ellipse(px, py, 6.5, 3.8, time + i, 0, Math.PI * 2);
        ctx.fill();
      }
      drawGodRays(ctx, '#FDE68A', time, 0.08);
      break;
    }

    case 'sad_swamp': {
      // Water horizon shimmer
      const wg = ctx.createLinearGradient(0, FLOOR_Y - 76, 0, FLOOR_Y);
      wg.addColorStop(0, '#0F5132');
      wg.addColorStop(1, '#14532D');
      ctx.fillStyle = wg;
      ctx.fillRect(-180, FLOOR_Y - 76, ARENA_WIDTH + 360, 80);
      // Glowing water ripples & floating lotus lanterns
      for (let i = 0; i < 5; i++) {
        const lx = 140 + i * 240 + Math.sin(time * 0.9 + i) * 14;
        const ly = FLOOR_Y - 38;
        ctx.fillStyle = '#166534';
        ctx.beginPath();
        ctx.ellipse(lx, ly + 8, 34, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FEF08A';
        ctx.shadowColor = '#4ADE80';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(lx, ly, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      // Rain streaks
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.34)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 48; i++) {
        const rx = ((i * 91 + time * 210) % (ARENA_WIDTH + 280)) - 140;
        const ry = (i * 63 + time * 560) % FLOOR_Y;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 10, ry + 26);
        ctx.stroke();
      }
      // Glowing fireflies
      for (let i = 0; i < 18; i++) {
        const fx = 60 + ((i * 137) % 1160) + Math.sin(time * 1.4 + i) * 28;
        const fy = 280 + Math.cos(time * 1.8 + i * 2) * 100;
        ctx.fillStyle = '#A3E635';
        ctx.globalAlpha = 0.4 + 0.55 * Math.sin(time * 4 + i);
        ctx.beginPath();
        ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      drawGodRays(ctx, '#4ADE80', time, 0.06);
      break;
    }

    case 'bonk_temple': {
      // Twin golden pagodas + giant hanging BONK bell
      ctx.fillStyle = '#78350F';
      ctx.strokeStyle = '#141026';
      ctx.lineWidth = 4;
      for (const px of [210, 1070]) {
        for (let tier = 0; tier < 3; tier++) {
          const w = 165 - tier * 32;
          const y = 420 - tier * 76;
          ctx.fillRect(px - w * 0.4, y, w * 0.8, 72);
          ctx.strokeRect(px - w * 0.4, y, w * 0.8, 72);
          ctx.fillStyle = '#B45309';
          ctx.beginPath();
          ctx.moveTo(px - w * 0.68, y + 6);
          ctx.lineTo(px, y - 34);
          ctx.lineTo(px + w * 0.68, y + 6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#78350F';
        }
      }
      // Giant Golden BONK Bell in center
      ctx.save();
      ctx.translate(640, 310);
      ctx.fillStyle = '#D97706';
      ctx.strokeStyle = '#141026';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-42, 0);
      ctx.quadraticCurveTo(-50, 90, -68, 128);
      ctx.lineTo(68, 128);
      ctx.quadraticCurveTo(50, 90, 42, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FDE68A';
      ctx.font = '900 28px "Be Vietnam Pro", "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BONK', 0, 86);
      ctx.restore();

      // Golden dust embers
      for (let i = 0; i < 28; i++) {
        const dx = ((i * 113 + time * 26) % (ARENA_WIDTH + 180)) - 90;
        const dy = FLOOR_Y - ((i * 71 + time * 46) % 460);
        ctx.fillStyle = '#FDE68A';
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(dx, dy, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      drawGodRays(ctx, '#FBBF24', time, 0.1);
      break;
    }

    case 'oiia_disco': {
      // Spinning holographic disco ball
      ctx.save();
      ctx.translate(640, 118);
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -140); ctx.lineTo(0, -48);
      ctx.stroke();
      const bg = ctx.createRadialGradient(-16, -16, 6, 0, 0, 56);
      bg.addColorStop(0, '#FFFFFF');
      bg.addColorStop(0.5, '#22D3EE');
      bg.addColorStop(1, '#4C1D95');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(0, 0, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      for (let r = -2; r <= 2; r++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, 54, Math.abs(r) * 18 + 6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Animated equalizer bars
      for (let i = 0; i < 28; i++) {
        const bh = 70 + Math.abs(Math.sin(time * 5.4 + i * 0.52)) * 230;
        const bx = i * 52 - 60;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(34, 211, 238, 0.42)' : 'rgba(236, 72, 153, 0.42)';
        ctx.fillRect(bx, FLOOR_Y - bh, 38, bh);
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = 0.7;
        ctx.fillRect(bx, FLOOR_Y - bh - 5, 38, 4);
        ctx.globalAlpha = 1;
      }
      // Sweeping spotlight beams
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 5; i++) {
        const lx = 140 + i * 250;
        const ang = Math.sin(time * 2.1 + i * 1.25) * 0.52;
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(34, 211, 238, 0.36)' : 'rgba(236, 72, 153, 0.36)';
        ctx.lineWidth = 34;
        ctx.beginPath();
        ctx.moveTo(lx, -40);
        ctx.lineTo(lx + Math.sin(ang) * 760, FLOOR_Y + 60);
        ctx.stroke();
      }
      ctx.restore();
      break;
    }

    case 'sahur_street': {
      // Stylized nocturnal shopfronts & apartment towers
      const buildings = [
        [-40, 220, 200],
        [150, 300, 170],
        [310, 190, 210],
        [510, 280, 190],
        [690, 210, 220],
        [900, 270, 180],
        [1070, 180, 240],
      ];
      for (const [bx, by, bw] of buildings) {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(bx, by, bw, FLOOR_Y - by);
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, by, bw, FLOOR_Y - by);
        for (let wy = by + 26; wy < FLOOR_Y - 58; wy += 44) {
          for (let wx = bx + 20; wx < bx + bw - 26; wx += 40) {
            if (((wx + wy) % 3) !== 0) {
              ctx.fillStyle = (wx % 2 === 0) ? '#FDBA74' : '#38BDF8';
              ctx.globalAlpha = 0.52;
              ctx.fillRect(wx, wy, 19, 24);
            }
          }
        }
        ctx.globalAlpha = 1;
      }
      // Volumetric streetlamp cones
      for (const lx of [210, 640, 1070]) {
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(lx - 6, 300, 12, FLOOR_Y - 300);
        ctx.fillRect(lx - 6, 294, 42, 10);
        const cone = ctx.createLinearGradient(lx, 304, lx, FLOOR_Y);
        cone.addColorStop(0, 'rgba(251, 146, 60, 0.42)');
        cone.addColorStop(1, 'rgba(251, 146, 60, 0.02)');
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.moveTo(lx + 10, 304);
        ctx.lineTo(lx - 110, FLOOR_Y);
        ctx.lineTo(lx + 150, FLOOR_Y);
        ctx.lineTo(lx + 30, 304);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'mount_sigma': {
      // Levitating obsidian monoliths
      for (let i = 0; i < 4; i++) {
        const mx = 180 + i * 310;
        const my = 290 + Math.sin(time * 1.4 + i * 1.6) * 18;
        ctx.fillStyle = '#09090B';
        ctx.strokeStyle = '#C084FC';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(mx, my - 46);
        ctx.lineTo(mx + 26, my);
        ctx.lineTo(mx, my + 54);
        ctx.lineTo(mx - 26, my);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Periodic forked violet lightning
      if (Math.sin(time * 2.15) > 0.9) {
        ctx.save();
        ctx.strokeStyle = '#F3E8FF';
        ctx.lineWidth = 6;
        ctx.shadowColor = '#A855F7';
        ctx.shadowBlur = 22;
        ctx.beginPath();
        ctx.moveTo(640, -20);
        ctx.lineTo(600, 140);
        ctx.lineTo(668, 240);
        ctx.lineTo(615, 430);
        ctx.lineTo(648, FLOOR_Y);
        ctx.stroke();
        ctx.restore();
      }
      drawGodRays(ctx, '#A855F7', time, 0.09);
      break;
    }
  }
  ctx.restore();

  // === REFLECTIVE ARENA FLOOR ===
  const ground = ctx.createLinearGradient(0, FLOOR_Y, 0, ARENA_HEIGHT + 90);
  ground.addColorStop(0, st.groundTop);
  ground.addColorStop(1, st.groundBottom);
  ctx.fillStyle = ground;
  ctx.fillRect(-200, FLOOR_Y, ARENA_WIDTH + 400, ARENA_HEIGHT - FLOOR_Y + 110);

  // Horizon floor sheen band
  const sheen = ctx.createLinearGradient(0, FLOOR_Y, 0, FLOOR_Y + 42);
  sheen.addColorStop(0, st.horizonGlow + '44');
  sheen.addColorStop(1, 'transparent');
  ctx.fillStyle = sheen;
  ctx.fillRect(-200, FLOOR_Y, ARENA_WIDTH + 400, 42);

  // Bold comic edge line
  ctx.strokeStyle = '#141026';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-200, FLOOR_Y);
  ctx.lineTo(ARENA_WIDTH + 200, FLOOR_Y);
  ctx.stroke();

  // Perspective floor tiles / planks / glowing disco grid
  ctx.strokeStyle =
    stageId === 'oiia_disco'
      ? 'rgba(34, 211, 238, 0.45)'
      : stageId === 'mount_sigma'
        ? 'rgba(192, 132, 252, 0.42)'
        : 'rgba(20, 16, 38, 0.35)';
  ctx.lineWidth = 3;
  for (let i = -3; i <= 15; i++) {
    const gx = i * 110 - parallax * 1.15;
    ctx.beginPath();
    ctx.moveTo(gx, FLOOR_Y);
    ctx.lineTo(gx + (gx - ARENA_WIDTH * 0.5) * 0.48, ARENA_HEIGHT + 80);
    ctx.stroke();
  }
  if (stageId === 'oiia_disco' || stageId === 'mount_sigma') {
    for (let y = FLOOR_Y + 28; y < ARENA_HEIGHT + 60; y += 34) {
      ctx.beginPath();
      ctx.moveTo(-200, y);
      ctx.lineTo(ARENA_WIDTH + 200, y);
      ctx.stroke();
    }
  }
}

// Foreground parallax depth layer drawn AFTER fighters & projectiles
export function renderStageForeground(
  ctx: CanvasRenderingContext2D,
  stageId: StageId,
  time: number,
  cameraX: number
): void {
  const fgShift = -(cameraX - ARENA_WIDTH * 0.5) * 0.38;
  ctx.save();
  ctx.translate(fgShift, 0);

  const sway = Math.sin(time * 1.8) * 0.06;
  if (stageId === 'skill_issue_dojo' || stageId === 'bonk_temple') {
    drawHangingLantern(ctx, 90, 42, stageId === 'bonk_temple' ? '#FBBF24' : '#FF4D6D', sway);
    drawHangingLantern(ctx, 1190, 42, stageId === 'bonk_temple' ? '#FBBF24' : '#FF4D6D', -sway);
  } else if (stageId === 'sad_swamp') {
    // Low drifting mist & dark foreground reeds
    ctx.fillStyle = 'rgba(134, 239, 172, 0.1)';
    ctx.fillRect(-200, FLOOR_Y + 32, ARENA_WIDTH + 400, 120);
    ctx.strokeStyle = '#052E16';
    ctx.lineWidth = 8;
    for (const rx of [-20, 32, 1240, 1290]) {
      ctx.beginPath();
      ctx.moveTo(rx, ARENA_HEIGHT + 40);
      ctx.quadraticCurveTo(rx + Math.sin(time * 1.6) * 14, FLOOR_Y + 20, rx + 24, FLOOR_Y - 70);
      ctx.stroke();
    }
  } else if (stageId === 'sahur_street') {
    // Overhead utility powerlines
    ctx.strokeStyle = '#09090B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-200, 26);
    ctx.quadraticCurveTo(640, 92, 1480, 22);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-200, 56);
    ctx.quadraticCurveTo(640, 124, 1480, 48);
    ctx.stroke();
  } else if (stageId === 'mount_sigma') {
    // Floating foreground jagged obsidian shards
    ctx.fillStyle = '#09090B';
    ctx.strokeStyle = '#A855F7';
    ctx.lineWidth = 2.5;
    for (const [sx, sy] of [[24, 540], [1250, 500]]) {
      const yOff = Math.sin(time * 2 + sx) * 10;
      ctx.beginPath();
      ctx.moveTo(sx, sy + yOff - 28);
      ctx.lineTo(sx + 20, sy + yOff + 8);
      ctx.lineTo(sx - 18, sy + yOff + 32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  ctx.restore();
}
