import {
  FLOOR_Y,
  type FighterState,
  type HitboxSource,
  type MoveDef,
  type SkeletonPose,
  type Vec2,
} from '../data/types.ts';
import { WEAPONS } from '../data/weapons.ts';

export interface PoseAngles {
  pelvisY: number; // offset from ground (negative = up)
  torsoAngle: number; // radians, 0 = straight up, positive = lean forward
  headAngle: number;
  shoulderLAngle: number;
  elbowLAngle: number;
  shoulderRAngle: number;
  elbowRAngle: number;
  hipLAngle: number;
  kneeLAngle: number;
  hipRAngle: number;
  kneeRAngle: number;
  weaponAngle: number; // relative to forearm R
  offhandAngle: number; // relative to forearm L
}

// Hero comic proportions (at scale = 1.0)
const PELVIS_BASE_Y = -94;
const TORSO_LEN = 62;
const NECK_OFFSET = 33;
const UPPER_ARM_LEN = 34;
const FORE_ARM_LEN = 32;
const THIGH_LEN = 48;
const SHIN_LEN = 48;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function lerpPose(a: PoseAngles, b: PoseAngles, t: number): PoseAngles {
  const c = Math.max(0, Math.min(1, t));
  return {
    pelvisY: lerp(a.pelvisY, b.pelvisY, c),
    torsoAngle: lerp(a.torsoAngle, b.torsoAngle, c),
    headAngle: lerp(a.headAngle, b.headAngle, c),
    shoulderLAngle: lerp(a.shoulderLAngle, b.shoulderLAngle, c),
    elbowLAngle: lerp(a.elbowLAngle, b.elbowLAngle, c),
    shoulderRAngle: lerp(a.shoulderRAngle, b.shoulderRAngle, c),
    elbowRAngle: lerp(a.elbowRAngle, b.elbowRAngle, c),
    hipLAngle: lerp(a.hipLAngle, b.hipLAngle, c),
    kneeLAngle: lerp(a.kneeLAngle, b.kneeLAngle, c),
    hipRAngle: lerp(a.hipRAngle, b.hipRAngle, c),
    kneeRAngle: lerp(a.kneeRAngle, b.kneeRAngle, c),
    weaponAngle: lerp(a.weaponAngle, b.weaponAngle, c),
    offhandAngle: lerp(a.offhandAngle, b.offhandAngle, c),
  };
}

// dirUp(angle) = (sin(angle), -cos(angle)) for torso/head
// dirDown(angle) = (sin(angle), cos(angle)) for arms/legs hanging down
// For grounded poses, keep hipAngle + kneeAngle within [-0.95, 0.95] so shins ALWAYS point downward.
function dirUp(angle: number): Vec2 {
  return { x: Math.sin(angle), y: -Math.cos(angle) };
}

function dirDown(angle: number): Vec2 {
  return { x: Math.sin(angle), y: Math.cos(angle) };
}

function addScaled(p: Vec2, d: Vec2, len: number): Vec2 {
  return { x: p.x + d.x * len, y: p.y + d.y * len };
}

// Athletic Shadow Fight-style guard stance
const IDLE_POSE: PoseAngles = {
  pelvisY: 0,
  torsoAngle: 0.14,
  headAngle: -0.06,
  shoulderLAngle: -0.28,
  elbowLAngle: 1.08,
  shoulderRAngle: 0.44,
  elbowRAngle: 1.12,
  hipLAngle: -0.34,
  kneeLAngle: 0.14, // shin = -0.20 (planted back leg)
  hipRAngle: 0.38,
  kneeRAngle: -0.22, // shin = +0.16 (bent lead leg)
  weaponAngle: 0.38,
  offhandAngle: 0.25,
};

// Deep grounded martial crouch (both knees bent, shins pointing down)
const CROUCH_POSE: PoseAngles = {
  pelvisY: 28,
  torsoAngle: 0.38,
  headAngle: -0.22,
  shoulderLAngle: 0.16,
  elbowLAngle: 1.38,
  shoulderRAngle: 0.54,
  elbowRAngle: 1.28,
  hipLAngle: -0.78,
  kneeLAngle: 0.85, // shin = +0.07
  hipRAngle: 0.82,
  kneeRAngle: -0.88, // shin = -0.06
  weaponAngle: 0.22,
  offhandAngle: 0.32,
};

const BLOCK_POSE: PoseAngles = {
  pelvisY: 4,
  torsoAngle: 0.02,
  headAngle: 0.08,
  shoulderLAngle: 0.68,
  elbowLAngle: 1.72,
  shoulderRAngle: 0.88,
  elbowRAngle: 1.62,
  hipLAngle: -0.44,
  kneeLAngle: 0.2, // shin = -0.24
  hipRAngle: 0.34,
  kneeRAngle: -0.26, // shin = +0.08
  weaponAngle: 0.92,
  offhandAngle: 0.78,
};

const BLOCK_LOW_POSE: PoseAngles = {
  pelvisY: 28,
  torsoAngle: 0.32,
  headAngle: -0.1,
  shoulderLAngle: 0.68,
  elbowLAngle: 1.48,
  shoulderRAngle: 0.86,
  elbowRAngle: 1.32,
  hipLAngle: -0.78,
  kneeLAngle: 0.85,
  hipRAngle: 0.82,
  kneeRAngle: -0.88,
  weaponAngle: 0.45,
  offhandAngle: 0.4,
};

const HITSTUN_POSE: PoseAngles = {
  pelvisY: 6,
  torsoAngle: -0.42,
  headAngle: -0.42,
  shoulderLAngle: -0.68,
  elbowLAngle: 0.4,
  shoulderRAngle: -0.22,
  elbowRAngle: 0.35,
  hipLAngle: -0.48,
  kneeLAngle: 0.16,
  hipRAngle: 0.28,
  kneeRAngle: -0.34,
  weaponAngle: -0.5,
  offhandAngle: -0.3,
};

const GUARD_BREAK_POSE: PoseAngles = {
  pelvisY: 14,
  torsoAngle: -0.52,
  headAngle: -0.38,
  shoulderLAngle: -0.95,
  elbowLAngle: 0.25,
  shoulderRAngle: -0.65,
  elbowRAngle: 0.25,
  hipLAngle: -0.52,
  kneeLAngle: 0.28,
  hipRAngle: 0.42,
  kneeRAngle: -0.48,
  weaponAngle: -0.8,
  offhandAngle: -0.7,
};

const KNOCKDOWN_POSE: PoseAngles = {
  pelvisY: 72,
  torsoAngle: -1.48,
  headAngle: -0.12,
  shoulderLAngle: -0.85,
  elbowLAngle: 0.35,
  shoulderRAngle: -1.1,
  elbowRAngle: 0.4,
  hipLAngle: 1.25,
  kneeLAngle: -0.15,
  hipRAngle: 1.38,
  kneeRAngle: -0.35,
  weaponAngle: -0.3,
  offhandAngle: -0.2,
};

const VICTORY_POSE: PoseAngles = {
  pelvisY: -2,
  torsoAngle: -0.04,
  headAngle: -0.08,
  shoulderLAngle: 0.35,
  elbowLAngle: 1.38,
  shoulderRAngle: 2.38,
  elbowRAngle: 0.42,
  hipLAngle: -0.34,
  kneeLAngle: 0.16,
  hipRAngle: 0.38,
  kneeRAngle: -0.18,
  weaponAngle: 0.18,
  offhandAngle: 0.24,
};

const JUMP_POSE: PoseAngles = {
  pelvisY: -6,
  torsoAngle: 0.22,
  headAngle: -0.1,
  shoulderLAngle: -0.52,
  elbowLAngle: 1.28,
  shoulderRAngle: 0.88,
  elbowRAngle: 0.92,
  hipLAngle: -0.48,
  kneeLAngle: -0.92,
  hipRAngle: 0.78,
  kneeRAngle: -0.86,
  weaponAngle: 0.32,
  offhandAngle: 0.22,
};

const CHARGE_POSE: PoseAngles = {
  pelvisY: 16,
  torsoAngle: -0.08,
  headAngle: -0.18,
  shoulderLAngle: -0.52,
  elbowLAngle: 1.85,
  shoulderRAngle: 0.72,
  elbowRAngle: 1.72,
  hipLAngle: -0.62,
  kneeLAngle: 0.65,
  hipRAngle: 0.66,
  kneeRAngle: -0.68,
  weaponAngle: 0.75,
  offhandAngle: 0.65,
};

const SUPER_DASH_POSE: PoseAngles = {
  pelvisY: -12,
  torsoAngle: 1.05,
  headAngle: -0.65,
  shoulderLAngle: -0.95,
  elbowLAngle: 0.35,
  shoulderRAngle: 1.25,
  elbowRAngle: 0.25,
  hipLAngle: -1.15,
  kneeLAngle: -0.45,
  hipRAngle: -0.82,
  kneeRAngle: -0.75,
  weaponAngle: -0.4,
  offhandAngle: -0.3,
};

function getMovePose(move: MoveDef | null, progress: number): PoseAngles {
  const archetype = move?.poseArchetype ?? 'slash';
  const w = progress < 0.28 ? easeInOutQuad(progress / 0.28) : 1;
  const s =
    progress >= 0.28 && progress < 0.58
      ? easeOutQuart((progress - 0.28) / 0.3)
      : progress >= 0.58
        ? 1
        : 0;
  const r = progress >= 0.58 ? easeInOutQuad((progress - 0.58) / 0.42) : 0;

  let windup: PoseAngles = IDLE_POSE;
  let strike: PoseAngles = IDLE_POSE;

  switch (archetype) {
    case 'jab':
      windup = { ...IDLE_POSE, torsoAngle: -0.18, shoulderRAngle: -0.55, elbowRAngle: 1.5 };
      strike = { ...IDLE_POSE, torsoAngle: 0.38, shoulderRAngle: 1.52, elbowRAngle: 0.12, hipRAngle: 0.5, kneeRAngle: -0.36 };
      break;
    case 'slash':
      windup = { ...IDLE_POSE, torsoAngle: -0.26, shoulderRAngle: -0.95, elbowRAngle: 1.45, weaponAngle: -0.42 };
      strike = { ...IDLE_POSE, torsoAngle: 0.46, shoulderRAngle: 1.56, elbowRAngle: 0.2, weaponAngle: 0.16, hipRAngle: 0.62, kneeRAngle: -0.48, hipLAngle: -0.58, kneeLAngle: 0.18 };
      break;
    case 'heavy_smash':
      windup = { ...IDLE_POSE, pelvisY: -8, torsoAngle: -0.36, shoulderRAngle: 2.62, elbowRAngle: 0.5, weaponAngle: -0.22 };
      strike = { ...IDLE_POSE, pelvisY: 14, torsoAngle: 0.64, shoulderRAngle: 1.46, elbowRAngle: 0.12, weaponAngle: 0.22, hipRAngle: 0.84, kneeRAngle: -0.68, hipLAngle: -0.68, kneeLAngle: 0.34 };
      break;
    case 'launcher':
      windup = { ...CROUCH_POSE, torsoAngle: 0.22, shoulderRAngle: 0.4, elbowRAngle: 0.5, weaponAngle: 0.6 };
      strike = { ...IDLE_POSE, pelvisY: -12, torsoAngle: -0.2, shoulderRAngle: 2.68, elbowRAngle: 0.12, weaponAngle: 0.12, hipLAngle: -0.4, kneeLAngle: 0.14, hipRAngle: 0.55, kneeRAngle: -0.26 };
      break;
    case 'low_sweep':
      windup = { ...CROUCH_POSE, torsoAngle: 0.25, shoulderRAngle: -0.65, elbowRAngle: 1.32 };
      strike = { ...CROUCH_POSE, pelvisY: 36, torsoAngle: 0.68, shoulderRAngle: 1.28, elbowRAngle: 0.12, hipLAngle: 1.42, kneeLAngle: -0.05, hipRAngle: -0.58, kneeRAngle: 0.72, weaponAngle: 0.18 };
      break;
    case 'overhead':
      windup = { ...JUMP_POSE, pelvisY: -8, shoulderRAngle: 2.55, elbowRAngle: 0.65, weaponAngle: -0.4 };
      strike = { ...IDLE_POSE, pelvisY: 16, torsoAngle: 0.52, shoulderRAngle: 0.72, elbowRAngle: 0.25, weaponAngle: 0.18 };
      break;
    case 'kick':
    case 'vanish':
      windup = { ...IDLE_POSE, pelvisY: -6, torsoAngle: -0.15, hipRAngle: 0.9, kneeRAngle: -1.2 };
      strike = { ...IDLE_POSE, pelvisY: -10, torsoAngle: -0.42, hipRAngle: 1.78, kneeRAngle: -0.05, shoulderRAngle: -0.4, shoulderLAngle: 0.8 };
      break;
    case 'air_slash':
      windup = { ...JUMP_POSE, shoulderRAngle: 2.1, elbowRAngle: 0.8 };
      strike = { ...JUMP_POSE, torsoAngle: 0.42, shoulderRAngle: 1.55, elbowRAngle: 0.15, weaponAngle: 0.22 };
      break;
    case 'air_spike':
      windup = { ...JUMP_POSE, shoulderRAngle: 2.65, elbowRAngle: 0.35, weaponAngle: -0.25 };
      strike = { ...JUMP_POSE, torsoAngle: 0.75, shoulderRAngle: 1.1, elbowRAngle: 0.15, weaponAngle: 0.65 };
      break;
    case 'rush':
      windup = { ...IDLE_POSE, pelvisY: 10, torsoAngle: -0.1, shoulderRAngle: -0.78, elbowRAngle: 1.56, weaponAngle: 0.48 };
      strike = { ...IDLE_POSE, pelvisY: 16, torsoAngle: 0.72, shoulderRAngle: 1.6, elbowRAngle: 0.08, weaponAngle: 0.04, hipRAngle: 0.9, kneeRAngle: -0.72, hipLAngle: -0.82, kneeLAngle: 0.36 };
      break;
    case 'upper_spin': {
      const spin = progress * Math.PI * 8;
      return {
        ...JUMP_POSE,
        pelvisY: -10,
        torsoAngle: Math.sin(spin) * 0.3,
        shoulderRAngle: 2.35,
        shoulderLAngle: -1.65,
        elbowRAngle: 0.2,
        elbowLAngle: 0.2,
        weaponAngle: spin * 0.35,
      };
    }
    case 'slam':
      windup = { ...IDLE_POSE, pelvisY: -16, torsoAngle: -0.32, shoulderRAngle: 2.68, elbowRAngle: 0.35 };
      strike = { ...CROUCH_POSE, pelvisY: 28, torsoAngle: 0.85, shoulderRAngle: 1.05, elbowRAngle: 0.12, weaponAngle: 0.42 };
      break;
    case 'throw':
      windup = { ...IDLE_POSE, pelvisY: 14, torsoAngle: 0.55, shoulderLAngle: 1.2, shoulderRAngle: 1.35, elbowLAngle: 0.6, elbowRAngle: 0.6 };
      strike = { ...IDLE_POSE, pelvisY: 4, torsoAngle: -0.52, shoulderLAngle: 2.35, shoulderRAngle: 2.4, elbowLAngle: 0.25, elbowRAngle: 0.25, hipRAngle: 0.7, kneeRAngle: -0.34 };
      break;
    case 'ranged':
      windup = { ...IDLE_POSE, torsoAngle: -0.28, shoulderRAngle: -0.85, elbowRAngle: 1.25 };
      strike = { ...IDLE_POSE, torsoAngle: 0.34, shoulderRAngle: 1.54, elbowRAngle: 0.12, weaponAngle: -0.5 };
      break;
    case 'super_dash':
      return SUPER_DASH_POSE;
    case 'ult_spin': {
      const spin = progress * Math.PI * 10;
      return {
        ...IDLE_POSE,
        pelvisY: -14 + Math.sin(spin) * 6,
        torsoAngle: Math.sin(spin) * 0.35,
        shoulderRAngle: 1.6,
        shoulderLAngle: -1.6,
        elbowRAngle: 0.15,
        elbowLAngle: 0.15,
        hipRAngle: 0.55,
        kneeRAngle: -0.3,
        hipLAngle: -0.55,
        kneeLAngle: 0.3,
        weaponAngle: spin * 0.5,
        offhandAngle: -spin * 0.5,
      };
    }
    case 'ult_flurry':
    case 'ult_smash': {
      const pulse = Math.sin(progress * Math.PI * 6);
      windup = { ...IDLE_POSE, pelvisY: -10, torsoAngle: -0.3, shoulderRAngle: 2.55, elbowRAngle: 0.4, shoulderLAngle: 2.1, elbowLAngle: 0.6 };
      strike = {
        ...IDLE_POSE,
        pelvisY: 6 + pulse * 6,
        torsoAngle: 0.55 + pulse * 0.15,
        shoulderRAngle: 1.55 + pulse * 0.45,
        elbowRAngle: 0.15,
        shoulderLAngle: 1.35 - pulse * 0.4,
        elbowLAngle: 0.25,
        weaponAngle: 0.2 + pulse * 0.25,
        hipRAngle: 0.75,
        kneeRAngle: -0.5,
        hipLAngle: -0.65,
        kneeLAngle: 0.25,
      };
      break;
    }
  }

  if (progress < 0.28) return lerpPose(IDLE_POSE, windup, w);
  if (progress < 0.58) return lerpPose(windup, strike, s);
  return lerpPose(strike, IDLE_POSE, r);
}

function getTargetPose(f: FighterState, move: MoveDef | null): PoseAngles {
  const t = f.stateFrame;
  switch (f.state) {
    case 'idle': {
      const breath = Math.sin(t * 0.105);
      const sway = Math.sin(t * 0.055);
      return {
        ...IDLE_POSE,
        pelvisY: breath * 3.0,
        torsoAngle: IDLE_POSE.torsoAngle + breath * 0.035 + sway * 0.02,
        headAngle: IDLE_POSE.headAngle - breath * 0.02,
        shoulderRAngle: IDLE_POSE.shoulderRAngle + breath * 0.08,
        shoulderLAngle: IDLE_POSE.shoulderLAngle - breath * 0.06,
      };
    }
    case 'walk_f':
    case 'walk_b': {
      const dir = f.state === 'walk_f' ? 1 : -1;
      const cycle = t * 0.21 * dir;
      const s = Math.sin(cycle);
      const c = Math.cos(cycle);
      return {
        ...IDLE_POSE,
        pelvisY: -Math.abs(s) * 4,
        torsoAngle: dir > 0 ? 0.2 : 0.04,
        hipLAngle: -s * 0.56,
        kneeLAngle: Math.max(-0.42, Math.min(0.45, c * 0.38 + s * 0.16)),
        hipRAngle: s * 0.56,
        kneeRAngle: Math.max(-0.42, Math.min(0.45, -c * 0.38 - s * 0.16)),
        shoulderLAngle: s * 0.32 - 0.2,
        shoulderRAngle: -s * 0.24 + 0.45,
      };
    }
    case 'crouch':
      return CROUCH_POSE;
    case 'jump':
      return JUMP_POSE;
    case 'roll_f':
    case 'roll_b': {
      const p = Math.min(1, f.moveFrame / 24);
      const sign = f.state === 'roll_f' ? 1 : -1;
      return {
        pelvisY: 36,
        torsoAngle: sign * p * Math.PI * 2,
        headAngle: 0.4,
        shoulderLAngle: 0.9,
        elbowLAngle: 1.8,
        shoulderRAngle: 0.9,
        elbowRAngle: 1.8,
        hipLAngle: 0.95,
        kneeLAngle: -1.7,
        hipRAngle: 0.85,
        kneeRAngle: -1.7,
        weaponAngle: 0.5,
        offhandAngle: 0.5,
      };
    }
    case 'block':
      return BLOCK_POSE;
    case 'block_low':
      return BLOCK_LOW_POSE;
    case 'hitstun':
      return lerpPose(HITSTUN_POSE, IDLE_POSE, Math.min(1, t / 24) * 0.22);
    case 'guard_break':
      return {
        ...GUARD_BREAK_POSE,
        torsoAngle: GUARD_BREAK_POSE.torsoAngle + Math.sin(t * 0.45) * 0.08,
      };
    case 'knockdown':
    case 'ko':
      return KNOCKDOWN_POSE;
    case 'wakeup':
      return lerpPose(KNOCKDOWN_POSE, IDLE_POSE, easeInOutQuad(Math.min(1, t / 18)));
    case 'victory':
      return {
        ...VICTORY_POSE,
        pelvisY: -2 + Math.sin(t * 0.14) * 3,
      };
    case 'ult_cutin':
      return {
        ...VICTORY_POSE,
        pelvisY: -4,
        torsoAngle: 0.18,
        shoulderRAngle: 1.72,
        elbowRAngle: 0.48,
        shoulderLAngle: 1.32,
        elbowLAngle: 0.78,
      };
    case 'charge':
      return {
        ...CHARGE_POSE,
        pelvisY: CHARGE_POSE.pelvisY + Math.sin(t * 0.55) * 3,
      };
    case 'super_dash':
      return SUPER_DASH_POSE;
    case 'attack': {
      const total = move ? move.totalFrames : 28;
      const p = Math.min(1, f.moveFrame / Math.max(1, total));
      return getMovePose(move, p);
    }
  }
}

export function solveSkeleton(f: FighterState, move: MoveDef | null): SkeletonPose {
  const angles = getTargetPose(f, move);
  const scale = f.scale;
  const facing = f.facing;
  const wDef = WEAPONS[f.weaponId];

  const pelvisL: Vec2 = { x: 0, y: PELVIS_BASE_Y + angles.pelvisY };
  const tDir = dirUp(angles.torsoAngle);
  const torsoL = addScaled(pelvisL, tDir, TORSO_LEN);
  const hDir = dirUp(angles.torsoAngle + angles.headAngle);
  const headL = addScaled(torsoL, hDir, NECK_OFFSET);

  // Shoulders slightly offset from torso top
  const shoulderLL: Vec2 = { x: torsoL.x - 10, y: torsoL.y + 8 };
  const shoulderRL: Vec2 = { x: torsoL.x + 10, y: torsoL.y + 8 };

  // Left arm (offhand)
  const uaLAng = angles.torsoAngle + angles.shoulderLAngle;
  const elbowLL = addScaled(shoulderLL, dirDown(uaLAng), UPPER_ARM_LEN);
  const faLAng = uaLAng + angles.elbowLAngle;
  const handLL = addScaled(elbowLL, dirDown(faLAng), FORE_ARM_LEN);

  // Right arm (primary weapon)
  const uaRAng = angles.torsoAngle + angles.shoulderRAngle;
  const elbowRL = addScaled(shoulderRL, dirDown(uaRAng), UPPER_ARM_LEN);
  const faRAng = uaRAng + angles.elbowRAngle;
  const handRL = addScaled(elbowRL, dirDown(faRAng), FORE_ARM_LEN);

  // Weapon vectors
  const wAng = faRAng + angles.weaponAngle;
  const weaponBaseL = handRL;
  const weaponTipL = addScaled(handRL, dirDown(wAng), wDef.reach);

  const ohAng = faLAng + angles.offhandAngle;
  const offhandBaseL = handLL;
  const offhandTipL = addScaled(handLL, dirDown(ohAng), wDef.dualWield ? wDef.reach * 0.92 : 16);

  // Legs
  const hipLL: Vec2 = { x: pelvisL.x - 8, y: pelvisL.y + 5 };
  const hipRL: Vec2 = { x: pelvisL.x + 8, y: pelvisL.y + 5 };

  const thLAng = angles.hipLAngle;
  const kneeLL = addScaled(hipLL, dirDown(thLAng), THIGH_LEN);
  const footLL = addScaled(kneeLL, dirDown(thLAng + angles.kneeLAngle), SHIN_LEN);

  const thRAng = angles.hipRAngle;
  const kneeRL = addScaled(hipRL, dirDown(thRAng), THIGH_LEN);
  const footRL = addScaled(kneeRL, dirDown(thRAng + angles.kneeRAngle), SHIN_LEN);

  // Auto ground-plant lowest foot flush onto FLOOR_Y when grounded
  const isAirOrDown =
    f.y < FLOOR_Y - 1 ||
    f.state === 'jump' ||
    f.state === 'super_dash' ||
    f.state === 'knockdown' ||
    f.state === 'ko' ||
    f.state === 'roll_f' ||
    f.state === 'roll_b' ||
    (move !== null && (move.poseArchetype === 'kick' || move.poseArchetype === 'vanish' || move.poseArchetype === 'low_sweep'));
  const plantShift = isAirOrDown ? 0 : -Math.max(footLL.y, footRL.y) - 4;

  const toWorld = (p: Vec2): Vec2 => ({
    x: f.x + p.x * facing * scale,
    y: f.y + (p.y + plantShift) * scale,
  });

  return {
    pelvis: toWorld(pelvisL),
    torso: toWorld(torsoL),
    head: toWorld(headL),
    shoulderL: toWorld(shoulderLL),
    elbowL: toWorld(elbowLL),
    handL: toWorld(handLL),
    shoulderR: toWorld(shoulderRL),
    elbowR: toWorld(elbowRL),
    handR: toWorld(handRL),
    hipL: toWorld(hipLL),
    kneeL: toWorld(kneeLL),
    footL: toWorld(footLL),
    hipR: toWorld(hipRL),
    kneeR: toWorld(kneeRL),
    footR: toWorld(footRL),
    weaponBase: toWorld(weaponBaseL),
    weaponTip: toWorld(weaponTipL),
    offhandBase: toWorld(offhandBaseL),
    offhandTip: toWorld(offhandTipL),
    bodyAngle: angles.torsoAngle * facing,
    headAngle: (angles.torsoAngle + angles.headAngle) * facing,
    weaponAngle: wAng * facing,
    offhandAngle: ohAng * facing,
    scale,
  };
}

export interface CircleBox {
  x: number;
  y: number;
  r: number;
}

export interface FighterHurtboxes {
  head: CircleBox;
  torso: CircleBox;
  legs: CircleBox;
}

export function getHurtboxes(pose: SkeletonPose): FighterHurtboxes {
  const s = pose.scale;
  return {
    head: { x: pose.head.x, y: pose.head.y, r: 30 * s },
    torso: {
      x: (pose.pelvis.x + pose.torso.x) * 0.5,
      y: (pose.pelvis.y + pose.torso.y) * 0.5,
      r: 36 * s,
    },
    legs: {
      x: pose.pelvis.x,
      y: (pose.kneeL.y + pose.kneeR.y) * 0.5,
      r: 34 * s,
    },
  };
}

export function getActiveHitbox(
  pose: SkeletonPose,
  source: HitboxSource,
  radius: number,
  weaponRadiusBonus: number
): CircleBox {
  const s = pose.scale;
  switch (source) {
    case 'weapon':
      return {
        x: pose.weaponBase.x * 0.28 + pose.weaponTip.x * 0.72,
        y: pose.weaponBase.y * 0.28 + pose.weaponTip.y * 0.72,
        r: (radius + weaponRadiusBonus) * s,
      };
    case 'offhand':
      return {
        x: pose.offhandBase.x * 0.3 + pose.offhandTip.x * 0.7,
        y: pose.offhandBase.y * 0.3 + pose.offhandTip.y * 0.7,
        r: radius * s,
      };
    case 'footR':
      return { x: pose.footR.x, y: pose.footR.y, r: radius * s };
    case 'footL':
      return { x: pose.footL.x, y: pose.footL.y, r: radius * s };
    case 'handR':
      return { x: pose.handR.x, y: pose.handR.y, r: radius * s };
    case 'body':
    default:
      return { x: pose.torso.x, y: pose.torso.y + 18 * s, r: radius * s };
  }
}

export function circlesOverlap(a: CircleBox, b: CircleBox): boolean {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const rs = a.r + b.r;
  return dx * dx + dy * dy <= rs * rs;
}

export function segmentHitsCircle(a: Vec2, b: Vec2, segRadius: number, c: CircleBox): boolean {
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const lenSq = abx * abx + aby * aby;
  const t = lenSq > 0.0001 ? Math.max(0, Math.min(1, ((c.x - a.x) * abx + (c.y - a.y) * aby) / lenSq)) : 0;
  const px = a.x + abx * t;
  const py = a.y + aby * t;
  const dx = c.x - px;
  const dy = c.y - py;
  const rs = segRadius + c.r;
  return dx * dx + dy * dy <= rs * rs;
}
