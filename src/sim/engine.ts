import { FIGHTERS } from '../data/fighters.ts';
import { MOVES } from '../data/moves.ts';
import { WEAPONS } from '../data/weapons.ts';
import {
  FLOOR_Y,
  InputBits,
  ROUND_TIME_FRAMES,
  WALL_LEFT,
  WALL_RIGHT,
  type FighterState,
  type GamePhase,
  type MatchConfig,
  type MoveDef,
  type MoveId,
  type ProjectileState,
  type SimSnapshot,
  type SimSnapshotFighter,
  type SkeletonPose,
  type VfxEvent,
} from '../data/types.ts';
import { createFighter, isGrounded, isVulnerableToAction, resetFighterForRound } from './fighter.ts';
import { circlesOverlap, getActiveHitbox, getHurtboxes, segmentHitsCircle, solveSkeleton } from './skeleton.ts';

const GRAVITY = 0.72;
const PUSHBOX_MIN_DIST = 62;
const THROW_RANGE = 96;
const INTRO_FRAMES = 75;
const ULT_CUTIN_FRAMES = 28;
const ROUND_OVER_FRAMES = 105;
const RANGED_COOLDOWN_FRAMES = 72;
const SUPER_DASH_COOLDOWN_FRAMES = 44;

export class FightEngine {
  public config: MatchConfig;
  public fighters: [FighterState, FighterState];
  public projectiles: ProjectileState[] = [];
  public events: VfxEvent[] = [];

  public tick = 0;
  public phase: GamePhase = 'intro';
  public phaseTimer = INTRO_FRAMES;
  public roundNumber = 1;
  public roundTimerFrames = ROUND_TIME_FRAMES;
  public hitstopFrames = 0;
  public slowMoFrames = 0;
  public slowMoSubTick = 0;
  public ultSlot: 0 | 1 | null = null;
  public winnerSlot: 0 | 1 | null = null;
  public nextProjectileId = 1;
  public shakeIntensity = 0;

  public poses: [SkeletonPose, SkeletonPose];

  constructor(config: MatchConfig) {
    this.config = config;
    const f0 = createFighter(0, config.p1, 380, 1);
    const f1 = createFighter(1, config.p2, 900, -1);
    this.fighters = [f0, f1];
    this.poses = [solveSkeleton(f0, null), solveSkeleton(f1, null)];
    this.emit({ type: 'round_start', x: 640, y: 260, text: 'ROUND 1' });
  }

  public drainEvents(): VfxEvent[] {
    if (this.events.length === 0) return [];
    const out = this.events;
    this.events = [];
    return out;
  }

  private emit(ev: VfxEvent): void {
    this.events.push(ev);
  }

  public step(input0: number, input1: number): void {
    this.tick++;
    this.shakeIntensity = Math.max(0, this.shakeIntensity * 0.88 - 0.15);

    if (this.slowMoFrames > 0) {
      this.slowMoFrames--;
      this.slowMoSubTick++;
      if (this.slowMoSubTick % 4 !== 0) {
        this.updateTrailsOnly();
        return;
      }
    }

    if (this.hitstopFrames > 0) {
      this.hitstopFrames--;
      for (const f of this.fighters) {
        if (f.flashTimer > 0) f.flashTimer--;
      }
      return;
    }

    if (this.phase === 'intro') {
      this.phaseTimer--;
      this.fighters[0].stateFrame++;
      this.fighters[1].stateFrame++;
      this.updateFacing();
      this.updatePoses();
      if (this.phaseTimer <= 0) {
        this.phase = 'fighting';
        this.emit({ type: 'comic_text', x: 640, y: 260, text: 'FIGHT!', color: '#FFE047', scale: 1.8 });
      }
      return;
    }

    if (this.phase === 'ult_cutin') {
      this.phaseTimer--;
      if (this.phaseTimer <= 0 && this.ultSlot !== null) {
        const attacker = this.fighters[this.ultSlot];
        const def = FIGHTERS[attacker.id];
        this.phase = 'fighting';
        this.startMove(attacker, def.skills.ultMoveId);
        if (def.skills.ultMoveId === 'ult_oiia') {
          this.emit({ type: 'oiia_spin', x: attacker.x, y: attacker.y - 80, slot: attacker.slot });
        } else if (def.skills.ultMoveId === 'ult_chad') {
          this.emit({ type: 'sigma_bass', x: attacker.x, y: attacker.y - 80, slot: attacker.slot });
        }
        this.ultSlot = null;
      }
      this.updatePoses();
      return;
    }

    if (this.phase === 'round_over') {
      this.phaseTimer--;
      this.stepPhysicsOnly(this.fighters[0], false);
      this.stepPhysicsOnly(this.fighters[1], false);
      this.updatePoses();
      if (this.phaseTimer <= 0) {
        if (this.fighters[0].roundsWon >= 2 || this.fighters[1].roundsWon >= 2) {
          this.phase = 'match_over';
          this.winnerSlot = this.fighters[0].roundsWon >= 2 ? 0 : 1;
        } else {
          this.roundNumber++;
          this.startNextRound();
        }
      }
      return;
    }

    if (this.phase === 'match_over') {
      for (const f of this.fighters) {
        f.stateFrame++;
        if (f.slot === this.winnerSlot && f.state !== 'ko') {
          f.state = 'victory';
        }
      }
      this.updatePoses();
      return;
    }

    if (this.roundTimerFrames > 0) {
      this.roundTimerFrames--;
      if (this.roundTimerFrames === 0) {
        this.resolveTimeOut();
        return;
      }
    }

    const inputs: [number, number] = [input0, input1];
    this.updateFacing();

    for (let i = 0; i < 2; i++) {
      this.stepFighter(this.fighters[i], this.fighters[1 - i], inputs[i]);
    }

    this.resolvePushbox();
    this.updatePoses();
    this.checkMeleeHits(this.fighters[0], this.fighters[1], this.poses[0], this.poses[1]);
    this.checkMeleeHits(this.fighters[1], this.fighters[0], this.poses[1], this.poses[0]);
    this.stepProjectiles();
    this.checkKo();
  }

  private startNextRound(): void {
    resetFighterForRound(this.fighters[0], 380, 1);
    resetFighterForRound(this.fighters[1], 900, -1);
    this.projectiles = [];
    this.roundTimerFrames = ROUND_TIME_FRAMES;
    this.phase = 'intro';
    this.phaseTimer = INTRO_FRAMES;
    this.hitstopFrames = 0;
    this.slowMoFrames = 0;
    this.updatePoses();
    this.emit({ type: 'round_start', x: 640, y: 260, text: `ROUND ${this.roundNumber}` });
  }

  private updateFacing(): void {
    const f0 = this.fighters[0];
    const f1 = this.fighters[1];
    const dx = f1.x - f0.x;
    if (Math.abs(dx) < 8) return;
    if (f0.state !== 'attack' && f0.state !== 'roll_f' && f0.state !== 'roll_b' && f0.state !== 'super_dash') {
      f0.facing = dx >= 0 ? 1 : -1;
    }
    if (f1.state !== 'attack' && f1.state !== 'roll_f' && f1.state !== 'roll_b' && f1.state !== 'super_dash') {
      f1.facing = dx >= 0 ? -1 : 1;
    }
  }

  private canGatlingCancel(f: FighterState, targetTier: number): boolean {
    if (f.state !== 'attack' || !f.currentMoveId || !f.lastHitConnected) return false;
    const cur = MOVES[f.currentMoveId];
    if (cur.category === 'ult' || cur.category === 'super') return false;
    const curTier = cur.cancelTier ?? 1;
    return targetTier > curTier;
  }

  private stepFighter(f: FighterState, opp: FighterState, input: number): void {
    const prev = f.prevInput;
    f.prevInput = input;

    const justLight = (input & InputBits.LIGHT) !== 0 && (prev & InputBits.LIGHT) === 0;
    const justMed = (input & InputBits.MEDIUM) !== 0 && (prev & InputBits.MEDIUM) === 0;
    const justHeavy = (input & InputBits.HEAVY) !== 0 && (prev & InputBits.HEAVY) === 0;
    const justSkill = (input & InputBits.SKILL) !== 0 && (prev & InputBits.SKILL) === 0;
    const justDash = (input & InputBits.DASH) !== 0 && (prev & InputBits.DASH) === 0;
    const justSuper = (input & InputBits.SUPER) !== 0 && (prev & InputBits.SUPER) === 0;
    const justRoll = (input & InputBits.ROLL) !== 0 && (prev & InputBits.ROLL) === 0;

    const leftHeld = (input & InputBits.LEFT) !== 0;
    const rightHeld = (input & InputBits.RIGHT) !== 0;
    const upHeld = (input & InputBits.UP) !== 0;
    const downHeld = (input & InputBits.DOWN) !== 0;
    const dashHeld = (input & InputBits.DASH) !== 0;
    const forwardHeld = f.facing === 1 ? rightHeld : leftHeld;
    const backHeld = f.facing === 1 ? leftHeld : rightHeld;

    f.stateFrame++;
    if (f.rangedCooldown > 0) f.rangedCooldown--;
    if (f.superDashCooldown > 0) f.superDashCooldown--;
    if (f.slowTimer > 0) f.slowTimer--;
    if (f.flashTimer > 0) f.flashTimer--;
    if (f.goldenTimer > 0) f.goldenTimer--;
    if (f.sigmaTimer > 0) f.sigmaTimer--;
    if (f.comboTimer > 0) {
      f.comboTimer--;
      if (f.comboTimer === 0) f.comboCount = 0;
    }
    if (f.guardRegenDelay > 0) {
      f.guardRegenDelay--;
    } else if (f.guard < f.maxGuard && f.state !== 'block' && f.state !== 'block_low' && f.state !== 'guard_break') {
      f.guard = Math.min(f.maxGuard, f.guard + 0.45);
    }

    // Input buffer
    if (justSuper) { f.bufferedAction = 'super'; f.bufferTimer = 10; }
    else if (justSkill) { f.bufferedAction = 'skill'; f.bufferTimer = 10; }
    else if (justHeavy) { f.bufferedAction = 'heavy'; f.bufferTimer = 10; }
    else if (justMed) { f.bufferedAction = 'medium'; f.bufferTimer = 10; }
    else if (justLight) { f.bufferedAction = 'light'; f.bufferTimer = 10; }
    else if (justDash) { f.bufferedAction = 'dash'; f.bufferTimer = 10; }
    else if (justRoll) { f.bufferedAction = backHeld ? 'roll_b' : 'roll_f'; f.bufferTimer = 10; }
    else if (f.bufferTimer > 0) {
      f.bufferTimer--;
      if (f.bufferTimer === 0) f.bufferedAction = null;
    }

    const speedMult = f.slowTimer > 0 ? 0.62 : 1.0;

    // Stun / block states
    if (f.state === 'hitstun' || f.state === 'guard_break' || f.state === 'block' || f.state === 'block_low') {
      if (f.stunTimer > 0) f.stunTimer--;
      if (f.stunTimer <= 0) {
        if (f.state === 'block_low' && downHeld) f.state = 'crouch';
        else f.state = 'idle';
        f.stateFrame = 0;
        f.wallBouncePending = false;
        f.wallBounceUsedInCombo = false;
      }
      this.stepPhysicsOnly(f, true);
      return;
    }

    if (f.state === 'knockdown') {
      if (f.stunTimer > 0) f.stunTimer--;
      if (f.stunTimer <= 0 && isGrounded(f)) {
        f.state = 'wakeup';
        f.stateFrame = 0;
        f.wallBouncePending = false;
        f.wallBounceUsedInCombo = false;
      }
      this.stepPhysicsOnly(f, true);
      return;
    }

    if (f.state === 'wakeup') {
      if (f.stateFrame >= 16) {
        f.state = 'idle';
        f.stateFrame = 0;
      }
      this.stepPhysicsOnly(f, false);
      return;
    }

    // Ki / Aura Charge (hold 2I while grounded)
    if (f.state === 'charge') {
      if (!downHeld || !dashHeld || !isGrounded(f)) {
        f.state = 'idle';
        f.stateFrame = 0;
        return;
      }
      f.vx *= 0.6;
      f.rizz = Math.min(f.maxRizz, f.rizz + 0.85 * f.rizzGainMult);
      if (f.stateFrame % 12 === 1) {
        this.emit({ type: 'charge_pulse', x: f.x, y: f.y - 60, slot: f.slot, color: FIGHTERS[f.id].palette.aura });
      }
      this.stepPhysicsOnly(f, false);
      return;
    }

    // Homing Super Dash
    if (f.state === 'super_dash') {
      f.moveFrame++;
      const tx = opp.x - f.facing * 24;
      const ty = Math.min(FLOOR_Y, opp.y - 10);
      const dx = tx - f.x;
      const dy = ty - f.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 1) {
        f.vx = (dx / dist) * 16.0;
        f.vy = (dy / dist) * 14.5;
      }
      f.facing = opp.x >= f.x ? 1 : -1;

      // Cancel into air normals if hitting opponent
      if (f.lastHitConnected && (justLight || justMed || justHeavy)) {
        f.state = 'jump';
        f.currentMoveId = null;
        if (justLight) this.startMove(f, 'air_light');
        else if (justMed) this.startMove(f, 'air_med');
        else this.startMove(f, 'air_heavy');
        return;
      }

      if (f.moveFrame >= 28 || (dist < 46 && f.moveFrame >= 8)) {
        f.vx *= 0.35;
        f.vy = Math.min(f.vy, -3.5);
        f.state = isGrounded(f) ? 'idle' : 'jump';
        f.currentMoveId = null;
        f.moveFrame = 0;
        f.stateFrame = 0;
      }
      this.stepPhysicsOnly(f, false);
      return;
    }

    // Roll
    if (f.state === 'roll_f' || f.state === 'roll_b') {
      f.moveFrame++;
      const m = MOVES[f.state];
      if (m.lungeStart !== undefined && m.lungeEnd !== undefined && f.moveFrame >= m.lungeStart && f.moveFrame <= m.lungeEnd) {
        f.vx = (m.lungeSpeed ?? 0) * f.facing * speedMult;
      }
      if (f.moveFrame >= m.totalFrames) {
        f.state = 'idle';
        f.stateFrame = 0;
        f.currentMoveId = null;
        f.moveFrame = 0;
        f.vx *= 0.25;
      }
      this.stepPhysicsOnly(f, false);
      return;
    }

    // Active Attack + DBFZ Gatling / Super / Dash / Vanish Cancels
    if (f.state === 'attack' && f.currentMoveId) {
      const m = MOVES[f.currentMoveId];
      const wDef = WEAPONS[f.weaponId];
      const weaponSpeed = m.category === 'light' || m.category === 'medium' || m.category === 'heavy' ? Math.max(0.9, wDef.speedMult) : 1.0;
      f.moveFrame += weaponSpeed * speedMult;

      // Auto-combo chain queuing (5J->5JJ->5JJJ, 5K->5KK)
      if ((justLight && m.category === 'light' && m.chainTo) || (justMed && m.category === 'medium' && m.chainTo)) {
        if (f.moveFrame >= (m.chainWindowStart ?? 6)) {
          f.queuedChain = true;
        }
      }

      // On-hit or on-block Gatling & Cancel routes!
      if (f.lastHitConnected) {
        if (justSuper && f.rizz >= 50 && m.category !== 'ult' && m.category !== 'super') {
          this.triggerSuperOrUlt(f, backHeld);
          return;
        }
        if (justDash && backHeld && f.rizz >= 25) {
          this.triggerVanish(f, opp);
          return;
        }
        if (justDash && m.launchAir && f.superDashCooldown <= 0) {
          this.triggerSuperDash(f, opp);
          return;
        }
        if (justSkill && this.canGatlingCancel(f, 4)) {
          this.executeSkill(f, forwardHeld, downHeld);
          return;
        }
        if (justHeavy && this.canGatlingCancel(f, 3)) {
          const mid = !isGrounded(f) ? 'air_heavy' : downHeld ? 'heavy_2_launch' : 'heavy_5';
          this.startMove(f, mid);
          return;
        }
        if (justMed && this.canGatlingCancel(f, 2)) {
          const mid = !isGrounded(f) ? 'air_med' : downHeld ? 'med_low' : forwardHeld ? 'med_overhead' : 'med_1';
          this.startMove(f, mid);
          return;
        }
      }

      // Teleport behind at startup frame 4 (Trollo 6U / Chad Lv.1 / Vanish)
      if (m.teleportBehind && (f.moveHitMask & (1 << 10)) === 0 && f.moveFrame >= 3) {
        f.moveHitMask |= 1 << 10;
        this.emit({ type: 'vanish', x: f.x, y: f.y - 80, slot: f.slot });
        const behindDir = opp.facing;
        f.x = Math.max(WALL_LEFT, Math.min(WALL_RIGHT, opp.x - behindDir * 78));
        f.y = opp.y;
        f.facing = behindDir;
        this.emit({ type: 'vanish', x: f.x, y: f.y - 80, slot: f.slot });
      }

      // Lunge & step motion
      if (m.lungeStart !== undefined && m.lungeEnd !== undefined && f.moveFrame >= m.lungeStart && f.moveFrame <= m.lungeEnd) {
        f.vx = (m.lungeSpeed ?? 0) * f.facing * speedMult;
      } else if (f.moveFrame >= m.startup && f.moveFrame <= m.activeEnd && m.forwardStep !== 0) {
        f.vx = m.forwardStep * f.facing * 0.6;
      }

      // Vortex pull
      if (m.vortexPull && f.moveFrame >= m.activeStart && f.moveFrame <= m.activeEnd) {
        const dx = f.x - opp.x;
        const dist = Math.abs(dx);
        if (dist > 68 && dist < 440) {
          opp.x += Math.sign(dx) * m.vortexPull;
          opp.x = Math.max(WALL_LEFT, Math.min(WALL_RIGHT, opp.x));
        }
      }

      // Spawn projectiles (ranged_move, slam waves, Trollo barrage)
      if (m.id === 'ranged_move' && (f.moveHitMask & (1 << 9)) === 0 && f.moveFrame >= m.activeStart) {
        f.moveHitMask |= 1 << 9;
        this.spawnProjectile(f, 0);
      } else if (m.spawnProjectiles && (f.moveHitMask & (1 << 9)) === 0 && f.moveFrame >= m.activeStart) {
        f.moveHitMask |= 1 << 9;
        for (let k = 0; k < m.spawnProjectiles; k++) {
          this.spawnProjectile(f, (k - (m.spawnProjectiles - 1) * 0.5) * 1.4);
        }
      }

      f.spinAngle = m.poseArchetype === 'ult_spin' ? f.spinAngle + 0.72 : 0;

      if (m.giantScale && f.moveFrame >= m.startup && f.moveFrame <= m.activeEnd) {
        f.scale = Math.min(m.giantScale, f.scale + 0.08);
      } else {
        f.scale = Math.max(1, f.scale - 0.06);
      }

      // Auto-combo chain transition
      if (f.queuedChain && m.chainTo && f.moveFrame >= m.activeEnd + 1) {
        f.queuedChain = false;
        this.startMove(f, m.chainTo);
        this.stepPhysicsOnly(f, false);
        return;
      }

      if (f.moveFrame >= m.totalFrames) {
        f.state = isGrounded(f) ? 'idle' : 'jump';
        f.stateFrame = 0;
        f.currentMoveId = null;
        f.moveFrame = 0;
        f.queuedChain = false;
        f.lastHitConnected = false;
        f.spinAngle = 0;
        f.scale = 1;
      }

      this.stepPhysicsOnly(f, false);
      return;
    }

    f.scale = Math.max(1, f.scale - 0.08);
    f.spinAngle = 0;

    // Trigger buffered actions from idle/walk/crouch/jump/block
    if (isVulnerableToAction(f) || f.state === 'jump') {
      const grounded = isGrounded(f);
      const act = f.bufferedAction;

      if (act === 'super' && f.rizz >= 50) {
        f.bufferedAction = null;
        f.bufferTimer = 0;
        this.triggerSuperOrUlt(f, backHeld);
        return;
      }
      if (act === 'roll_f' && grounded) {
        f.bufferedAction = null;
        f.bufferTimer = 0;
        this.startRoll(f, 'roll_f');
        return;
      }
      if (act === 'roll_b' && grounded) {
        f.bufferedAction = null;
        f.bufferTimer = 0;
        this.startRoll(f, 'roll_b');
        return;
      }
      if (act === 'dash') {
        f.bufferedAction = null;
        f.bufferTimer = 0;
        if (backHeld && f.rizz >= 25) {
          this.triggerVanish(f, opp);
          return;
        }
        if (backHeld && grounded) {
          this.startRoll(f, 'roll_b');
          return;
        }
        if (downHeld && grounded) {
          f.state = 'charge';
          f.stateFrame = 0;
          f.vx = 0;
          return;
        }
        if (grounded && Math.abs(opp.x - f.x) <= THROW_RANGE) {
          this.startMove(f, 'throw_move');
          return;
        }
        if (f.superDashCooldown <= 0) {
          this.triggerSuperDash(f, opp);
          return;
        }
      }
      if (act === 'skill') {
        f.bufferedAction = null;
        f.bufferTimer = 0;
        this.executeSkill(f, forwardHeld, downHeld);
        return;
      }
      if (act === 'heavy') {
        f.bufferedAction = null;
        f.bufferTimer = 0;
        const mid: MoveId = !grounded ? 'air_heavy' : downHeld ? 'heavy_2_launch' : 'heavy_5';
        this.startMove(f, mid);
        return;
      }
      if (act === 'medium') {
        f.bufferedAction = null;
        f.bufferTimer = 0;
        const mid: MoveId = !grounded ? 'air_med' : downHeld ? 'med_low' : forwardHeld ? 'med_overhead' : 'med_1';
        this.startMove(f, mid);
        return;
      }
      if (act === 'light') {
        f.bufferedAction = null;
        f.bufferTimer = 0;
        const mid: MoveId = !grounded ? 'air_light' : downHeld ? 'light_low' : 'light_1';
        this.startMove(f, mid);
        return;
      }
    }

    // Movement when grounded
    if (isGrounded(f)) {
      f.airDashUsed = false;
      if (upHeld) {
        f.vy = -14.5;
        f.vx = (forwardHeld ? 5.8 : backHeld ? -5.0 : 0) * f.facing * speedMult;
        f.state = 'jump';
        f.stateFrame = 0;
      } else if (downHeld) {
        f.vx *= 0.65;
        f.state = 'crouch';
      } else if (forwardHeld) {
        f.vx = f.moveSpeed * f.facing * speedMult;
        f.state = 'walk_f';
      } else if (backHeld) {
        f.vx = -f.moveSpeed * 0.82 * f.facing * speedMult;
        f.state = 'walk_b';
      } else {
        f.vx *= 0.68;
        f.state = 'idle';
      }
    } else {
      f.state = 'jump';
    }

    this.stepPhysicsOnly(f, false);
  }

  private executeSkill(f: FighterState, forwardHeld: boolean, downHeld: boolean): void {
    const def = FIGHTERS[f.id];
    if (!isGrounded(f) || (!forwardHeld && !downHeld)) {
      if (f.rangedCooldown <= 0) {
        f.rangedCooldown = RANGED_COOLDOWN_FRAMES;
        this.startMove(f, 'ranged_move');
      }
      return;
    }
    if (downHeld) {
      this.startMove(f, def.skills.skillDownId);
    } else {
      this.startMove(f, def.skills.skillForwardId);
    }
  }

  private triggerSuperDash(f: FighterState, opp: FighterState): void {
    if (!isGrounded(f) && f.airDashUsed) return;
    if (!isGrounded(f)) f.airDashUsed = true;
    f.superDashCooldown = SUPER_DASH_COOLDOWN_FRAMES;
    f.state = 'super_dash';
    f.stateFrame = 0;
    f.currentMoveId = 'super_dash';
    f.moveFrame = 0;
    f.moveHitMask = 0;
    f.lastHitConnected = false;
    f.facing = opp.x >= f.x ? 1 : -1;
    this.emit({ type: 'super_dash', x: f.x, y: f.y - 70, slot: f.slot, color: FIGHTERS[f.id].palette.aura });
  }

  private triggerVanish(f: FighterState, opp: FighterState): void {
    f.rizz = Math.max(0, f.rizz - 25);
    f.currentMoveId = 'vanish_strike';
    f.state = 'attack';
    f.stateFrame = 0;
    f.moveFrame = 0;
    f.moveHitMask = 0;
    f.lastHitConnected = false;
    // Teleport happens immediately inside triggerVanish for snappy instant feel
    this.emit({ type: 'vanish', x: f.x, y: f.y - 80, slot: f.slot });
    const behindDir = opp.facing;
    f.x = Math.max(WALL_LEFT, Math.min(WALL_RIGHT, opp.x - behindDir * 78));
    f.y = Math.min(FLOOR_Y, opp.y);
    f.facing = behindDir;
    f.moveHitMask |= 1 << 10;
    this.emit({ type: 'vanish', x: f.x, y: f.y - 80, slot: f.slot });
    this.hitstopFrames = 4;
    this.shakeIntensity = 7;
  }

  private triggerSuperOrUlt(f: FighterState, backHeld: boolean): void {
    const def = FIGHTERS[f.id];
    if (f.rizz >= 100 && !backHeld) {
      f.rizz = 0;
      f.vx = 0;
      f.state = 'ult_cutin';
      f.stateFrame = 0;
      f.currentMoveId = null;
      this.phase = 'ult_cutin';
      this.phaseTimer = ULT_CUTIN_FRAMES;
      this.ultSlot = f.slot;
      this.shakeIntensity = 13;
      if (def.skills.ultMoveId === 'ult_pepo') f.goldenTimer = 110;
      if (def.skills.ultMoveId === 'ult_chad') f.sigmaTimer = 120;
      this.emit({
        type: 'ult_start',
        x: f.x,
        y: f.y - 120,
        text: def.skills.ultName,
        color: def.ultBannerColor,
        slot: f.slot,
        fighterId: f.id,
      });
    } else if (f.rizz >= 50) {
      f.rizz = Math.max(0, f.rizz - 50);
      this.startMove(f, def.skills.superLv1Id);
      this.hitstopFrames = 8;
      this.shakeIntensity = 9;
      this.emit({
        type: 'lv1_super',
        x: f.x,
        y: f.y - 140,
        text: def.skills.superLv1Name.toUpperCase(),
        color: def.ultBannerColor,
        slot: f.slot,
        fighterId: f.id,
      });
      if (def.skills.superLv1Id === 'sup_oiia_lv1') {
        this.emit({ type: 'oiia_spin', x: f.x, y: f.y - 80, slot: f.slot });
      } else if (def.skills.superLv1Id === 'sup_chad_lv1') {
        this.emit({ type: 'sigma_bass', x: f.x, y: f.y - 80, slot: f.slot });
      }
    }
  }

  private startRoll(f: FighterState, type: 'roll_f' | 'roll_b'): void {
    f.state = type;
    f.stateFrame = 0;
    f.currentMoveId = type;
    f.moveFrame = 0;
    f.moveHitMask = 0;
    this.emit({ type: 'roll', x: f.x, y: f.y - 40, slot: f.slot });
  }

  private startMove(f: FighterState, moveId: MoveId): void {
    const m = MOVES[moveId];
    f.state = 'attack';
    f.stateFrame = 0;
    f.currentMoveId = moveId;
    f.moveFrame = 0;
    f.moveHitMask = 0;
    f.queuedChain = false;
    f.lastHitConnected = false;
    if (m.jumpVelY) {
      f.vy = m.jumpVelY;
    }
    this.emit({
      type: 'swing',
      x: f.x,
      y: f.y - 100,
      slot: f.slot,
      weaponId: f.weaponId,
      heavy: m.damage >= 18 || m.category === 'ult' || m.category === 'super',
    });
  }

  private spawnProjectile(f: FighterState, vyOffset = 0): void {
    const pDef = FIGHTERS[f.id].projectile;
    const spawnY = pDef.groundHug ? FLOOR_Y - 26 : f.y - 116;
    this.projectiles.push({
      id: this.nextProjectileId++,
      ownerSlot: f.slot,
      fighterId: f.id,
      x: f.x + f.facing * 52,
      y: spawnY,
      vx: pDef.speed * f.facing,
      vy: vyOffset,
      radius: pDef.radius,
      damage: pDef.damage,
      guardDamage: pDef.guardDamage,
      shape: pDef.shape,
      color: pDef.color,
      accent: pDef.accent,
      slowFrames: pDef.slowFrames ?? 0,
      boomerang: pDef.boomerang ?? false,
      returning: false,
      life: 0,
      maxLife: 130,
      comicWord: pDef.comicWord,
      angle: 0,
    });
    this.emit({ type: 'projectile_spawn', x: f.x + f.facing * 52, y: spawnY, slot: f.slot });
  }

  private stepPhysicsOnly(f: FighterState, checkWallBounce: boolean): void {
    f.x += f.vx;
    f.y += f.vy;

    if (f.y < FLOOR_Y) {
      f.vy += GRAVITY;
    } else {
      f.y = FLOOR_Y;
      f.vy = 0;
      if (f.state === 'jump') {
        f.state = 'idle';
        f.stateFrame = 0;
        f.airDashUsed = false;
      }
    }

    if (f.x <= WALL_LEFT) {
      f.x = WALL_LEFT;
      if (checkWallBounce && f.wallBouncePending && !f.wallBounceUsedInCombo) {
        f.wallBouncePending = false;
        f.wallBounceUsedInCombo = true;
        f.vx = 8.4;
        f.vy = -9.6;
        f.stunTimer = Math.max(f.stunTimer, 34);
        this.hitstopFrames = 5;
        this.shakeIntensity = 12;
        this.emit({ type: 'wall_bounce', x: WALL_LEFT + 14, y: f.y - 80, text: 'WALL BOUNCE!', color: '#22D3EE' });
      } else if (f.vx < 0) {
        f.vx = 0;
      }
    } else if (f.x >= WALL_RIGHT) {
      f.x = WALL_RIGHT;
      if (checkWallBounce && f.wallBouncePending && !f.wallBounceUsedInCombo) {
        f.wallBouncePending = false;
        f.wallBounceUsedInCombo = true;
        f.vx = -8.4;
        f.vy = -9.6;
        f.stunTimer = Math.max(f.stunTimer, 34);
        this.hitstopFrames = 5;
        this.shakeIntensity = 12;
        this.emit({ type: 'wall_bounce', x: WALL_RIGHT - 14, y: f.y - 80, text: 'WALL BOUNCE!', color: '#22D3EE' });
      } else if (f.vx > 0) {
        f.vx = 0;
      }
    }

    if (f.state === 'hitstun' || f.state === 'guard_break' || f.state === 'block' || f.state === 'block_low' || f.state === 'knockdown' || f.state === 'ko') {
      f.vx *= isGrounded(f) ? 0.86 : 0.97;
    }
  }

  private resolvePushbox(): void {
    const f0 = this.fighters[0];
    const f1 = this.fighters[1];
    if (f0.state === 'roll_f' || f0.state === 'roll_b' || f1.state === 'roll_f' || f1.state === 'roll_b') return;
    if (f0.state === 'super_dash' || f1.state === 'super_dash') return;
    const dx = f1.x - f0.x;
    const dist = Math.abs(dx);
    if (dist < PUSHBOX_MIN_DIST) {
      const push = (PUSHBOX_MIN_DIST - dist) * 0.5;
      const dir = dx >= 0 ? 1 : -1;
      f0.x = Math.max(WALL_LEFT, Math.min(WALL_RIGHT, f0.x - dir * push));
      f1.x = Math.max(WALL_LEFT, Math.min(WALL_RIGHT, f1.x + dir * push));
    }
  }

  private updatePoses(): void {
    for (let i = 0; i < 2; i++) {
      const f = this.fighters[i];
      const move = f.currentMoveId ? MOVES[f.currentMoveId] : null;
      const pose = solveSkeleton(f, move);
      this.poses[i] = pose;

      if (
        (f.state === 'attack' && move && (move.category === 'light' || move.category === 'medium' || move.category === 'heavy' || move.category === 'skill' || move.category === 'super' || move.category === 'ult') && f.moveFrame >= move.startup - 2 && f.moveFrame <= move.activeEnd + 4) ||
        f.state === 'super_dash'
      ) {
        f.weaponTrail.unshift({
          x: pose.weaponTip.x,
          y: pose.weaponTip.y,
          bx: pose.weaponBase.x,
          by: pose.weaponBase.y,
          alpha: 0.95,
        });
        if (f.weaponTrail.length > 9) f.weaponTrail.pop();
      }
      for (const tr of f.weaponTrail) tr.alpha -= 0.14;
      f.weaponTrail = f.weaponTrail.filter((t) => t.alpha > 0.05);
    }
  }

  private updateTrailsOnly(): void {
    for (const f of this.fighters) {
      for (const tr of f.weaponTrail) tr.alpha -= 0.05;
      f.weaponTrail = f.weaponTrail.filter((t) => t.alpha > 0.05);
    }
  }

  private isInvulnerable(f: FighterState): boolean {
    if (f.state === 'wakeup') return true;
    if (f.currentMoveId) {
      const m = MOVES[f.currentMoveId];
      if (m.invulnStart !== undefined && m.invulnEnd !== undefined && f.moveFrame >= m.invulnStart && f.moveFrame <= m.invulnEnd) {
        return true;
      }
    }
    return false;
  }

  private checkMeleeHits(
    attacker: FighterState,
    defender: FighterState,
    atkPose: SkeletonPose,
    defPose: SkeletonPose
  ): void {
    if ((attacker.state !== 'attack' && attacker.state !== 'super_dash') || !attacker.currentMoveId) return;
    const m = MOVES[attacker.currentMoveId];
    if (m.category === 'ranged' || m.category === 'roll') return;
    if (defender.hp <= 0 || this.isInvulnerable(defender)) return;

    let hitBitIndex = -1;
    if (m.multiHitTicks && m.multiHitTicks.length > 0) {
      for (let idx = 0; idx < m.multiHitTicks.length; idx++) {
        const tickFrame = m.multiHitTicks[idx];
        if (attacker.moveFrame >= tickFrame && attacker.moveFrame <= tickFrame + 4 && (attacker.moveHitMask & (1 << idx)) === 0) {
          hitBitIndex = idx;
          break;
        }
      }
    } else {
      if (attacker.moveFrame >= m.activeStart && attacker.moveFrame <= m.activeEnd && (attacker.moveHitMask & 1) === 0) {
        hitBitIndex = 0;
      }
    }
    if (hitBitIndex < 0) return;

    const wDef = WEAPONS[attacker.weaponId];
    const hb = getActiveHitbox(
      atkPose,
      m.hitboxSource,
      m.hitboxRadius,
      m.category === 'medium' || m.category === 'heavy' || m.category === 'skill' ? wDef.hitboxRadius - 20 : 0
    );
    const hurt = getHurtboxes(defPose);
    const isWeaponSeg = m.hitboxSource === 'weapon' || m.hitboxSource === 'offhand';
    const segA = m.hitboxSource === 'offhand' ? atkPose.offhandBase : atkPose.weaponBase;
    const segB = m.hitboxSource === 'offhand' ? atkPose.offhandTip : atkPose.weaponTip;
    const segR = (m.hitboxRadius * 0.68 + (m.category === 'medium' || m.category === 'heavy' || m.category === 'skill' ? wDef.hitboxRadius - 20 : 0)) * atkPose.scale;

    const hitHead = isWeaponSeg ? segmentHitsCircle(segA, segB, segR, hurt.head) : circlesOverlap(hb, hurt.head);
    const hitTorso = isWeaponSeg ? segmentHitsCircle(segA, segB, segR, hurt.torso) : circlesOverlap(hb, hurt.torso);
    const hitLegs = isWeaponSeg ? segmentHitsCircle(segA, segB, segR, hurt.legs) : circlesOverlap(hb, hurt.legs);
    if (!hitHead && !hitTorso && !hitLegs) return;

    attacker.moveHitMask |= 1 << hitBitIndex;
    attacker.lastHitConnected = true;

    // Combo damage scaling so big combos stay fair
    const comboScale = Math.max(0.38, 1 - Math.max(0, attacker.comboCount) * 0.065);
    const useWeaponMult = m.category === 'medium' || m.category === 'heavy' || m.category === 'skill' || m.category === 'super' || m.category === 'ult';
    const rawDamage = m.damage * attacker.attackScale * (useWeaponMult ? wDef.damageMult : 1.0) * comboScale;
    const isHeadshot = hitHead && m.hitHeight !== 'low' && m.category !== 'throw';
    const finalDmg = Math.max(1, Math.round(rawDamage * (isHeadshot ? 1.2 : 1.0)));

    this.applyHit(
      attacker,
      defender,
      m,
      finalDmg,
      Math.round(m.guardDamage * wDef.guardDamageMult),
      hb.x,
      hb.y,
      isHeadshot
    );
  }

  private applyHit(
    attacker: FighterState,
    defender: FighterState,
    move: MoveDef,
    damage: number,
    guardDamage: number,
    hitX: number,
    hitY: number,
    isHeadshot: boolean
  ): void {
    const defCanStandBlock =
      defender.state === 'idle' || defender.state === 'walk_b' || defender.state === 'block';
    const defCanLowBlock = defender.state === 'crouch' || defender.state === 'block_low';
    const isBlocking =
      move.hitHeight !== 'unblockable' &&
      defender.state !== 'guard_break' &&
      ((move.hitHeight === 'low' && defCanLowBlock) ||
        (move.hitHeight === 'overhead' && defCanStandBlock) ||
        ((move.hitHeight === 'high' || move.hitHeight === 'mid') && (defCanStandBlock || defCanLowBlock)));

    const wDef = WEAPONS[attacker.weaponId];

    if (isBlocking) {
      const chip = Math.max(1, Math.round(damage * 0.2));
      defender.hp = Math.max(0, defender.hp - chip);
      defender.guard = Math.max(0, defender.guard - guardDamage);
      defender.guardRegenDelay = 75;
      defender.vx = move.knockbackX * 0.42 * attacker.facing;
      attacker.rizz = Math.min(attacker.maxRizz, attacker.rizz + move.rizzGainBlock * attacker.rizzGainMult);
      defender.rizz = Math.min(defender.maxRizz, defender.rizz + 5 * defender.rizzGainMult);

      if (defender.guard <= 0) {
        defender.guard = 0;
        defender.state = 'guard_break';
        defender.stateFrame = 0;
        defender.stunTimer = 58;
        defender.currentMoveId = null;
        this.hitstopFrames = 7;
        this.shakeIntensity = 12;
        this.emit({
          type: 'guard_break',
          x: defender.x,
          y: defender.y - 120,
          text: 'GUARD BREAK!',
          color: '#38BDF8',
          scale: 1.35,
        });
      } else {
        defender.state = defCanLowBlock && !defCanStandBlock ? 'block_low' : 'block';
        defender.stateFrame = 0;
        defender.stunTimer = move.blockstun;
        this.hitstopFrames = Math.max(2, Math.floor(move.hitstop * 0.7));
        this.shakeIntensity = Math.max(this.shakeIntensity, 3.5);
        this.emit({ type: 'block', x: hitX, y: hitY, heavy: damage >= 18 });
      }
      return;
    }

    // CLEAN HIT
    defender.hp = Math.max(0, defender.hp - damage);
    defender.flashTimer = 6;
    attacker.comboCount++;
    attacker.comboTimer = 92;
    attacker.rizz = Math.min(attacker.maxRizz, attacker.rizz + move.rizzGainHit * attacker.rizzGainMult);
    defender.rizz = Math.min(defender.maxRizz, defender.rizz + 6 * defender.rizzGainMult);

    const defMove = defender.currentMoveId ? MOVES[defender.currentMoveId] : null;
    const hasArmor = Boolean(defMove?.superArmor);

    if (!hasArmor) {
      defender.currentMoveId = null;
      defender.moveFrame = 0;
      defender.vx = move.knockbackX * attacker.facing;
      if (move.wallBounce) defender.wallBouncePending = true;

      if (move.antiGravity) {
        defender.vy = -10.5;
      } else if (move.launchAir) {
        defender.vy = move.knockbackY;
      } else if (move.airSpike) {
        defender.vy = 9.5;
      } else if (!isGrounded(defender) && move.knockbackY <= 0) {
        // Gentle air-juggle stall so 2L -> I -> j.J -> j.K -> j.L connects smoothly!
        defender.vy = Math.min(move.knockbackY, -5.2);
      } else if (move.knockbackY !== 0) {
        defender.vy = move.knockbackY;
      }

      if (move.category === 'throw' || move.airSpike || move.id === 'light_3') {
        defender.state = 'knockdown';
        defender.stunTimer = Math.max(32, move.hitstun);
      } else {
        defender.state = 'hitstun';
        defender.stunTimer = move.hitstun;
      }
      defender.stateFrame = 0;
    }

    this.hitstopFrames = move.hitstop + (isHeadshot ? 2 : 0);
    this.shakeIntensity = Math.max(this.shakeIntensity, Math.min(18, 4 + damage * 0.35));

    if (wDef.bonkSound || move.id === 'ult_cheemso' || move.id === 'sup_cheemso_lv1') {
      this.emit({ type: 'bonk', x: hitX, y: hitY, heavy: damage >= 15 });
    } else if (move.category === 'throw') {
      this.emit({ type: 'throw', x: hitX, y: hitY, text: move.comicWord, color: '#FF4D6D' });
    } else if (isHeadshot) {
      this.emit({ type: 'crit', x: hitX, y: hitY, text: 'CRIT!', color: '#FFE047', heavy: true });
    } else {
      this.emit({
        type: 'hit',
        x: hitX,
        y: hitY,
        text: attacker.comboCount >= 3 ? `${attacker.comboCount} HIT!` : move.comicWord,
        color: move.category === 'ult' || move.category === 'super' ? '#FF4D6D' : '#FFE047',
        heavy: damage >= 16 || move.category === 'ult' || move.category === 'super',
      });
    }
  }

  private stepProjectiles(): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life++;
      p.angle += 0.25 * Math.sign(p.vx || 1);

      if (p.boomerang && !p.returning && p.life > 34) {
        p.returning = true;
        p.vx = -p.vx;
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.life >= p.maxLife || p.x < -80 || p.x > 1360) {
        this.projectiles.splice(i, 1);
        continue;
      }

      const target = this.fighters[1 - p.ownerSlot];
      const attacker = this.fighters[p.ownerSlot];
      if (target.hp <= 0 || this.isInvulnerable(target)) continue;

      // Super Dash cuts right through enemy projectiles!
      if (target.state === 'super_dash') {
        const d = Math.hypot(target.x - p.x, target.y - 70 - p.y);
        if (d < p.radius + 54) {
          this.emit({ type: 'block', x: p.x, y: p.y, heavy: false });
          this.projectiles.splice(i, 1);
          continue;
        }
      }

      const hurt = getHurtboxes(this.poses[1 - p.ownerSlot]);
      const pBox = { x: p.x, y: p.y, r: p.radius };
      if (circlesOverlap(pBox, hurt.head) || circlesOverlap(pBox, hurt.torso) || circlesOverlap(pBox, hurt.legs)) {
        const fakeMove: MoveDef = {
          ...MOVES.ranged_move,
          damage: p.damage,
          guardDamage: p.guardDamage,
          hitHeight: p.shape === 'shockwave' ? 'low' : 'mid',
          comicWord: p.comicWord,
        };
        if (p.slowFrames > 0) target.slowTimer = Math.max(target.slowTimer, p.slowFrames);
        attacker.lastHitConnected = true;
        this.applyHit(attacker, target, fakeMove, p.damage, p.guardDamage, p.x, p.y, false);
        this.projectiles.splice(i, 1);
      }
    }
  }

  private resolveTimeOut(): void {
    const f0 = this.fighters[0];
    const f1 = this.fighters[1];
    const winner: 0 | 1 = f0.hp / f0.maxHp >= f1.hp / f1.maxHp ? 0 : 1;
    this.endRound(winner, 'TIME OVER');
  }

  private checkKo(): void {
    const f0 = this.fighters[0];
    const f1 = this.fighters[1];
    if (f0.hp <= 0 && f1.hp <= 0) {
      this.endRound(0, 'DOUBLE K.O.');
    } else if (f1.hp <= 0) {
      f1.state = 'ko';
      f1.vx = f0.facing * 8.5;
      f1.vy = -7.5;
      this.endRound(0, 'K.O.!');
    } else if (f0.hp <= 0) {
      f0.state = 'ko';
      f0.vx = f1.facing * 8.5;
      f0.vy = -7.5;
      this.endRound(1, 'K.O.!');
    }
  }

  private endRound(winnerSlot: 0 | 1, label: string): void {
    this.fighters[winnerSlot].roundsWon++;
    this.phase = 'round_over';
    this.phaseTimer = ROUND_OVER_FRAMES;
    this.slowMoFrames = 46;
    this.slowMoSubTick = 0;
    this.shakeIntensity = 16;
    this.emit({
      type: 'ko',
      x: 640,
      y: 260,
      text: label,
      color: '#FF4D6D',
      scale: 2.0,
      slot: winnerSlot,
    });
    this.emit({
      type: 'round_end',
      x: 640,
      y: 260,
      slot: winnerSlot,
      text: FIGHTERS[this.fighters[winnerSlot].id].name,
    });
  }

  public exportSnapshot(): SimSnapshot {
    const pack = (f: FighterState): SimSnapshotFighter => ({
      x: Math.round(f.x * 10) / 10,
      y: Math.round(f.y * 10) / 10,
      vx: Math.round(f.vx * 100) / 100,
      vy: Math.round(f.vy * 100) / 100,
      facing: f.facing,
      hp: f.hp,
      guard: Math.round(f.guard * 10) / 10,
      rizz: Math.round(f.rizz * 10) / 10,
      state: f.state,
      stateFrame: f.stateFrame,
      currentMoveId: f.currentMoveId,
      moveFrame: Math.round(f.moveFrame * 10) / 10,
      moveHitMask: f.moveHitMask,
      rangedCooldown: f.rangedCooldown,
      superDashCooldown: f.superDashCooldown,
      airDashUsed: f.airDashUsed,
      lastHitConnected: f.lastHitConnected,
      wallBouncePending: f.wallBouncePending,
      wallBounceUsedInCombo: f.wallBounceUsedInCombo,
      slowTimer: f.slowTimer,
      stunTimer: f.stunTimer,
      comboCount: f.comboCount,
      roundsWon: f.roundsWon,
    });

    return {
      tick: this.tick,
      phase: this.phase,
      phaseTimer: this.phaseTimer,
      roundNumber: this.roundNumber,
      roundTimerFrames: this.roundTimerFrames,
      hitstopFrames: this.hitstopFrames,
      ultSlot: this.ultSlot,
      winnerSlot: this.winnerSlot,
      fighters: [pack(this.fighters[0]), pack(this.fighters[1])],
      projectiles: this.projectiles.map((p) => ({ ...p })),
    };
  }

  public importSnapshot(snap: SimSnapshot): void {
    this.tick = snap.tick;
    this.phase = snap.phase;
    this.phaseTimer = snap.phaseTimer;
    this.roundNumber = snap.roundNumber;
    this.roundTimerFrames = snap.roundTimerFrames;
    this.hitstopFrames = snap.hitstopFrames;
    this.ultSlot = snap.ultSlot;
    this.winnerSlot = snap.winnerSlot;

    for (let i = 0; i < 2; i++) {
      const f = this.fighters[i];
      const s = snap.fighters[i];
      f.x = s.x;
      f.y = s.y;
      f.vx = s.vx;
      f.vy = s.vy;
      f.facing = s.facing;
      f.hp = s.hp;
      f.guard = s.guard;
      f.rizz = s.rizz;
      f.state = s.state;
      f.stateFrame = s.stateFrame;
      f.currentMoveId = s.currentMoveId;
      f.moveFrame = s.moveFrame;
      f.moveHitMask = s.moveHitMask;
      f.rangedCooldown = s.rangedCooldown;
      f.superDashCooldown = s.superDashCooldown;
      f.airDashUsed = s.airDashUsed;
      f.lastHitConnected = s.lastHitConnected;
      f.wallBouncePending = s.wallBouncePending;
      f.wallBounceUsedInCombo = s.wallBounceUsedInCombo;
      f.slowTimer = s.slowTimer;
      f.stunTimer = s.stunTimer;
      f.comboCount = s.comboCount;
      f.roundsWon = s.roundsWon;
    }

    this.projectiles = snap.projectiles.map((p) => ({ ...p }));
    this.updatePoses();
  }
}
