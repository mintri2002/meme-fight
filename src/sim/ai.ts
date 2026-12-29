import { FIGHTERS } from '../data/fighters.ts';
import { InputBits, type AIDifficulty } from '../data/types.ts';
import type { FightEngine } from './engine.ts';

export class FighterAI {
  private decisionCooldown = 0;
  private holdMoveDir: -1 | 0 | 1 = 0;
  private holdCrouch = false;
  private holdCharge = false;
  private randState: number;

  constructor(seed = 1337) {
    this.randState = seed >>> 0;
  }

  private rand(): number {
    this.randState = (Math.imul(this.randState, 1664525) + 1013904223) >>> 0;
    return this.randState / 4294967296;
  }

  public getInput(engine: FightEngine, slot: 0 | 1, difficulty: AIDifficulty): number {
    if (engine.phase !== 'fighting') return 0;

    const me = engine.fighters[slot];
    const opp = engine.fighters[1 - slot];
    const pers = FIGHTERS[me.id].ai;

    const diffAgg = difficulty === 'noob' ? 0.55 : difficulty === 'pro' ? 0.85 : 1.12;
    const diffReact = difficulty === 'noob' ? 0.32 : difficulty === 'pro' ? 0.62 : 0.88;

    const dx = opp.x - me.x;
    const dist = Math.abs(dx);
    const forwardBit = me.facing === 1 ? InputBits.RIGHT : InputBits.LEFT;
    const backBit = me.facing === 1 ? InputBits.LEFT : InputBits.RIGHT;

    // Reactive blocking
    if (opp.state === 'attack' && dist < 215 && this.rand() < pers.blockChance * diffReact) {
      let b = backBit;
      if (opp.currentMoveId === 'light_low' || opp.currentMoveId === 'med_low' || opp.currentMoveId === 'sk_cheemso_2u' || opp.currentMoveId === 'sk_sahuron_2u') {
        b |= InputBits.DOWN;
      }
      return b;
    }

    // Active Gatling Combo continuation when our hit connected!
    if (me.state === 'attack' && me.lastHitConnected) {
      const m = me.currentMoveId;
      if (m === 'light_1' || m === 'light_2') {
        if (this.rand() < 0.72 * diffAgg) return this.rand() < 0.5 ? InputBits.MEDIUM : InputBits.LIGHT;
      } else if (m === 'med_1' || m === 'med_2') {
        if (this.rand() < 0.62 * diffAgg) {
          return this.rand() < 0.45 ? (InputBits.DOWN | InputBits.HEAVY) : InputBits.HEAVY;
        }
      } else if (m === 'heavy_2_launch' && me.superDashCooldown <= 0 && this.rand() < 0.65 * diffAgg) {
        return InputBits.DASH; // Chase into Air Combo!
      } else if (m === 'heavy_5' && this.rand() < 0.55 * diffAgg) {
        if (me.rizz >= 50 && this.rand() < 0.55) return InputBits.SUPER;
        if (me.rizz >= 25 && difficulty === 'sigma' && this.rand() < 0.5) return backBit | InputBits.DASH;
        return forwardBit | InputBits.SKILL;
      }
    }

    // Air combo follow-ups during Super Dash
    if (me.state === 'super_dash' && me.lastHitConnected) {
      return InputBits.MEDIUM;
    }

    // Spend Super (50 Rizz) or Ultimate (100 Rizz)
    if (me.rizz >= 100 && dist < 340 && this.rand() < 0.09 * diffAgg) {
      return InputBits.SUPER;
    }
    if (me.rizz >= 50 && dist < 240 && this.rand() < 0.045 * diffAgg) {
      return InputBits.SUPER;
    }

    this.decisionCooldown--;
    if (this.decisionCooldown <= 0) {
      this.decisionCooldown =
        difficulty === 'noob'
          ? 14 + Math.floor(this.rand() * 14)
          : difficulty === 'pro'
            ? 8 + Math.floor(this.rand() * 9)
            : 5 + Math.floor(this.rand() * 7);
      this.holdCrouch = false;
      this.holdCharge = false;

      if (dist > 400) {
        const r = this.rand();
        if (me.rizz < 85 && r < 0.25 && difficulty !== 'noob') {
          this.holdCharge = true;
          return InputBits.DOWN | InputBits.DASH; // 2I Ki Charge
        }
        if (me.superDashCooldown <= 0 && r < 0.55 * diffAgg) {
          return InputBits.DASH; // Super Dash close the gap!
        }
        if (me.rangedCooldown <= 0 && r < 0.85) {
          return InputBits.SKILL; // 5U projectile
        }
        this.holdMoveDir = 1;
      } else if (dist > 185) {
        const r = this.rand();
        if (r < 0.36 * diffAgg) return forwardBit | InputBits.SKILL; // 6U advancing skill
        if (r < 0.58 * diffAgg) return InputBits.MEDIUM;
        if (r < 0.72 * diffAgg && me.rizz >= 25 && difficulty === 'sigma') return backBit | InputBits.DASH; // Vanish
        this.holdMoveDir = r < 0.88 ? 1 : -1;
      } else if (dist > 95) {
        const r = this.rand();
        if (r < pers.lowMixChance * 0.45) {
          this.holdCrouch = true;
          return InputBits.DOWN | (this.rand() < 0.55 ? InputBits.MEDIUM : InputBits.LIGHT);
        }
        if (r < pers.lowMixChance * 0.8) {
          return forwardBit | InputBits.MEDIUM; // 6K Overhead mix-up!
        }
        if (r < pers.aggression * 0.85) {
          return this.rand() < 0.5 ? InputBits.LIGHT : InputBits.MEDIUM;
        }
        if (r < 0.94) return InputBits.DOWN | InputBits.SKILL; // 2U anti-air / skill
        this.holdMoveDir = -1;
      } else {
        // Close range: grab, low, light auto-combo, or launcher
        const r = this.rand();
        if (r < pers.throwPreference * diffAgg) return InputBits.DASH; // Close Dragon Grab!
        if (r < pers.throwPreference + pers.lowMixChance * 0.45) return InputBits.DOWN | InputBits.LIGHT;
        if (r < 0.82) return InputBits.LIGHT;
        return InputBits.DOWN | InputBits.HEAVY;
      }
    }

    if (this.holdCharge) return InputBits.DOWN | InputBits.DASH;
    let input = 0;
    if (this.holdMoveDir === 1) input |= forwardBit;
    else if (this.holdMoveDir === -1) input |= backBit;
    if (this.holdCrouch) input |= InputBits.DOWN;
    return input;
  }
}
