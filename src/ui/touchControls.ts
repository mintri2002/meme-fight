import { InputBits } from '../data/types.ts';

export class TouchControls {
  public el: HTMLElement;
  private knob: HTMLElement;
  private joyBase: HTMLElement;
  private superBtn: HTMLElement;
  private onChange: (bits: number) => void;

  private joyPointerId: number | null = null;
  private joyOrigin = { x: 0, y: 0 };
  private joyBits = 0;
  private activeButtons = new Map<number, number>();

  constructor(onChange: (bits: number) => void) {
    this.onChange = onChange;
    this.el = document.createElement('div');
    this.el.id = 'touch-controls';
    this.el.className = 'touch-controls hidden';
    this.el.innerHTML = `
      <div class="touch-joy-zone">
        <div class="touch-joy-base">
          <div class="touch-joy-knob"></div>
        </div>
      </div>
      <div class="touch-btn-grid">
        <button class="t-btn t-skill" data-bit="${InputBits.SKILL}" type="button">SKILL</button>
        <button class="t-btn t-dash" data-bit="${InputBits.DASH}" type="button">DASH</button>
        <button class="t-btn t-super" data-bit="${InputBits.SUPER}" type="button">SUPER</button>
        <button class="t-btn t-light" data-bit="${InputBits.LIGHT}" type="button">L</button>
        <button class="t-btn t-med" data-bit="${InputBits.MEDIUM}" type="button">M</button>
        <button class="t-btn t-heavy" data-bit="${InputBits.HEAVY}" type="button">H</button>
      </div>
    `;

    this.joyBase = this.el.querySelector('.touch-joy-base')!;
    this.knob = this.el.querySelector('.touch-joy-knob')!;
    this.superBtn = this.el.querySelector('.t-super')!;

    this.bindJoystick();
    this.bindButtons();
  }

  public setVisible(visible: boolean): void {
    this.el.classList.toggle('hidden', !visible);
    if (!visible) {
      this.joyPointerId = null;
      this.joyBits = 0;
      this.activeButtons.clear();
      this.knob.style.transform = 'translate(0px, 0px)';
      this.emit();
    }
  }

  public setRizzState(rizz: number): void {
    const lv3 = rizz >= 100;
    const lv1 = rizz >= 50 && rizz < 100;
    this.superBtn.classList.toggle('ready', lv3);
    this.superBtn.classList.toggle('lv1-ready', lv1);
    this.superBtn.textContent = lv3 ? 'LV.3!' : lv1 ? 'LV.1' : 'SUPER';
  }

  private emit(): void {
    let bits = this.joyBits;
    for (const b of this.activeButtons.values()) bits |= b;
    this.onChange(bits);
  }

  private bindJoystick(): void {
    const zone = this.el.querySelector('.touch-joy-zone')!;
    zone.addEventListener('pointerdown', (e) => {
      const pe = e as PointerEvent;
      if (this.joyPointerId !== null) return;
      pe.preventDefault();
      (zone as HTMLElement).setPointerCapture(pe.pointerId);
      this.joyPointerId = pe.pointerId;
      const rect = this.joyBase.getBoundingClientRect();
      this.joyOrigin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      this.updateJoy(pe.clientX, pe.clientY);
    });

    zone.addEventListener('pointermove', (e) => {
      const pe = e as PointerEvent;
      if (pe.pointerId !== this.joyPointerId) return;
      pe.preventDefault();
      this.updateJoy(pe.clientX, pe.clientY);
    });

    const endJoy = (e: Event) => {
      const pe = e as PointerEvent;
      if (pe.pointerId !== this.joyPointerId) return;
      this.joyPointerId = null;
      this.joyBits = 0;
      this.knob.style.transform = 'translate(0px, 0px)';
      this.emit();
    };
    zone.addEventListener('pointerup', endJoy);
    zone.addEventListener('pointercancel', endJoy);
  }

  private updateJoy(cx: number, cy: number): void {
    const maxR = 44;
    const dx = cx - this.joyOrigin.x;
    const dy = cy - this.joyOrigin.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const ang = Math.atan2(dy, dx);
    const kx = dist > 0 ? Math.cos(ang) * clamped : 0;
    const ky = dist > 0 ? Math.sin(ang) * clamped : 0;
    this.knob.style.transform = `translate(${kx}px, ${ky}px)`;

    let bits = 0;
    if (dist > 14) {
      if (dx < -16) bits |= InputBits.LEFT;
      if (dx > 16) bits |= InputBits.RIGHT;
      if (dy < -22) bits |= InputBits.UP;
      if (dy > 20) bits |= InputBits.DOWN;
    }
    this.joyBits = bits;
    this.emit();
  }

  private bindButtons(): void {
    const buttons = this.el.querySelectorAll<HTMLButtonElement>('.t-btn');
    buttons.forEach((btn) => {
      const bit = Number(btn.dataset.bit || 0);
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        btn.setPointerCapture(e.pointerId);
        btn.classList.add('pressed');
        this.activeButtons.set(e.pointerId, bit);
        this.emit();
      });
      const release = (e: PointerEvent) => {
        btn.classList.remove('pressed');
        this.activeButtons.delete(e.pointerId);
        this.emit();
      };
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
    });
  }
}
