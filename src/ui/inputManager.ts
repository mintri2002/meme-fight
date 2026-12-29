import { InputBits } from '../data/types.ts';

export class InputManager {
  private keys = new Set<string>();
  private touchBits = 0;
  private lastTapTime: Record<string, number> = {};
  private rollPulseP1 = 0;
  private rollPulseP2 = 0;
  private onInputModeChange?: (isTouch: boolean) => void;
  public isTouchMode = false;

  constructor(onInputModeChange?: (isTouch: boolean) => void) {
    this.onInputModeChange = onInputModeChange;
    window.addEventListener('keydown', this.handleKeyDown, { passive: false });
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.handleBlur);
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('blur', this.handleBlur);
  }

  private setMode(touch: boolean): void {
    if (this.isTouchMode !== touch) {
      this.isTouchMode = touch;
      this.onInputModeChange?.(touch);
    }
  }

  public setTouchBits(bits: number): void {
    this.touchBits = bits;
    if (bits !== 0) this.setMode(true);
  }

  private handleBlur = (): void => {
    this.keys.clear();
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      e.preventDefault();
    }

    if (!this.keys.has(code)) {
      const now = performance.now();
      if (code === 'KeyA' || code === 'KeyD') {
        if (now - (this.lastTapTime[code] ?? 0) < 230) {
          this.rollPulseP1 = 4;
        }
        this.lastTapTime[code] = now;
      }
      if (code === 'ArrowLeft' || code === 'ArrowRight') {
        if (now - (this.lastTapTime[code] ?? 0) < 230) {
          this.rollPulseP2 = 4;
        }
        this.lastTapTime[code] = now;
      }
    }

    this.keys.add(code);
    this.setMode(false);
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  // Player 1: DBFZ-style WASD + J K L + U I O
  public getP1Input(): number {
    let bits = this.touchBits;
    if (this.keys.has('KeyA')) bits |= InputBits.LEFT;
    if (this.keys.has('KeyD')) bits |= InputBits.RIGHT;
    if (this.keys.has('KeyW')) bits |= InputBits.UP;
    if (this.keys.has('KeyS')) bits |= InputBits.DOWN;
    if (this.keys.has('KeyJ')) bits |= InputBits.LIGHT;
    if (this.keys.has('KeyK')) bits |= InputBits.MEDIUM;
    if (this.keys.has('KeyL')) bits |= InputBits.HEAVY;
    if (this.keys.has('KeyU')) bits |= InputBits.SKILL;
    if (this.keys.has('KeyI')) bits |= InputBits.DASH;
    if (this.keys.has('KeyO')) bits |= InputBits.SUPER;
    if (this.keys.has('ShiftLeft') || this.rollPulseP1 > 0) {
      bits |= InputBits.ROLL;
      if (this.rollPulseP1 > 0) this.rollPulseP1--;
    }
    return bits;
  }

  // Player 2 (Local 2P): Arrows + Numpad 1 2 3 / 4 5 6 (zero conflict with P1)
  public getP2Input(): number {
    let bits = 0;
    if (this.keys.has('ArrowLeft')) bits |= InputBits.LEFT;
    if (this.keys.has('ArrowRight')) bits |= InputBits.RIGHT;
    if (this.keys.has('ArrowUp')) bits |= InputBits.UP;
    if (this.keys.has('ArrowDown')) bits |= InputBits.DOWN;
    if (this.keys.has('Numpad1')) bits |= InputBits.LIGHT;
    if (this.keys.has('Numpad2')) bits |= InputBits.MEDIUM;
    if (this.keys.has('Numpad3')) bits |= InputBits.HEAVY;
    if (this.keys.has('Numpad4')) bits |= InputBits.SKILL;
    if (this.keys.has('Numpad5')) bits |= InputBits.DASH;
    if (this.keys.has('Numpad6')) bits |= InputBits.SUPER;
    if (this.keys.has('ShiftRight') || this.keys.has('Numpad0') || this.rollPulseP2 > 0) {
      bits |= InputBits.ROLL;
      if (this.rollPulseP2 > 0) this.rollPulseP2--;
    }
    return bits;
  }

  // Solo modes allow either WASD or Arrow keys for movement
  public getCombinedSinglePlayerInput(): number {
    let bits = this.getP1Input();
    if (this.keys.has('ArrowLeft')) bits |= InputBits.LEFT;
    if (this.keys.has('ArrowRight')) bits |= InputBits.RIGHT;
    if (this.keys.has('ArrowUp')) bits |= InputBits.UP;
    if (this.keys.has('ArrowDown')) bits |= InputBits.DOWN;
    return bits;
  }
}
