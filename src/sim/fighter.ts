import { FIGHTERS } from '../data/fighters.ts';
import {
  FLOOR_Y,
  type FaceMood,
  type FighterLoadout,
  type FighterState,
} from '../data/types.ts';

export function createFighter(
  slot: 0 | 1,
  loadout: FighterLoadout,
  startX: number,
  facing: 1 | -1
): FighterState {
  const def = FIGHTERS[loadout.fighterId];
  const weaponId = loadout.weaponId ?? def.defaultWeapon;
  const maxHp = Math.round(def.maxHp + (loadout.hpBonus ?? 0));

  return {
    slot,
    id: loadout.fighterId,
    weaponId,
    x: startX,
    y: FLOOR_Y,
    vx: 0,
    vy: 0,
    facing,
    hp: maxHp,
    maxHp,
    guard: 100,
    maxGuard: 100,
    guardRegenDelay: 0,
    rizz: 0,
    maxRizz: 100,
    rizzGainMult: loadout.rizzGainMult ?? 1.0,
    attackScale: def.attackScale + (loadout.attackScaleBonus ?? 0),
    moveSpeed: def.moveSpeed,
    state: 'idle',
    stateFrame: 0,
    currentMoveId: null,
    moveFrame: 0,
    moveHitMask: 0,
    queuedChain: false,
    bufferedAction: null,
    bufferTimer: 0,
    rangedCooldown: 0,
    superDashCooldown: 0,
    airDashUsed: false,
    lastHitConnected: false,
    wallBouncePending: false,
    wallBounceUsedInCombo: false,
    slowTimer: 0,
    flashTimer: 0,
    stunTimer: 0,
    comboCount: 0,
    comboTimer: 0,
    roundsWon: 0,
    prevInput: 0,
    weaponTrail: [],
    scale: 1,
    spinAngle: 0,
    goldenTimer: 0,
    sigmaTimer: 0,
  };
}

export function resetFighterForRound(f: FighterState, startX: number, facing: 1 | -1): void {
  f.x = startX;
  f.y = FLOOR_Y;
  f.vx = 0;
  f.vy = 0;
  f.facing = facing;
  f.hp = f.maxHp;
  f.guard = f.maxGuard;
  f.guardRegenDelay = 0;
  f.state = 'idle';
  f.stateFrame = 0;
  f.currentMoveId = null;
  f.moveFrame = 0;
  f.moveHitMask = 0;
  f.queuedChain = false;
  f.bufferedAction = null;
  f.bufferTimer = 0;
  f.rangedCooldown = 0;
  f.superDashCooldown = 0;
  f.airDashUsed = false;
  f.lastHitConnected = false;
  f.wallBouncePending = false;
  f.wallBounceUsedInCombo = false;
  f.slowTimer = 0;
  f.flashTimer = 0;
  f.stunTimer = 0;
  f.comboCount = 0;
  f.comboTimer = 0;
  f.weaponTrail = [];
  f.scale = 1;
  f.spinAngle = 0;
  f.goldenTimer = 0;
  f.sigmaTimer = 0;
}

export function getFaceMood(f: FighterState): FaceMood {
  if (f.state === 'ko' || f.state === 'knockdown') return 'ko';
  if (f.state === 'ult_cutin' || f.state === 'charge' || f.state === 'super_dash' || f.goldenTimer > 0 || f.sigmaTimer > 0) return 'ult';
  if (f.state === 'hitstun' || f.state === 'guard_break') return 'hurt';
  if (f.state === 'block' || f.state === 'block_low') return 'block';
  if (f.state === 'attack') return 'attack';
  return 'normal';
}

export function isGrounded(f: FighterState): boolean {
  return f.y >= FLOOR_Y - 0.5;
}

export function isVulnerableToAction(f: FighterState): boolean {
  return (
    f.state === 'idle' ||
    f.state === 'walk_f' ||
    f.state === 'walk_b' ||
    f.state === 'crouch' ||
    f.state === 'block' ||
    f.state === 'block_low'
  );
}
