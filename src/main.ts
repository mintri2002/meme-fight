import './styles.css';
import { SoundEngine } from './audio/soundEngine.ts';
import { FIGHTERS } from './data/fighters.ts';
import { CAMPAIGN_CHAPTERS, STAGES, STAGE_ORDER } from './data/stages.ts';
import {
  FIXED_DT,
  type AIDifficulty,
  type FighterId,
  type MatchConfig,
  type StageId,
} from './data/types.ts';
import { getWeaponText, t } from './i18n/translations.ts';
import { generateRoomCode, OnlineClient } from './net/onlineClient.ts';
import { CanvasRenderer } from './render/canvasRenderer.ts';
import { drawMemeHead } from './render/characterRenderer.ts';
import { FighterAI } from './sim/ai.ts';
import { FightEngine } from './sim/engine.ts';
import { getFaceMood } from './sim/fighter.ts';
import {
  getNoobyLoadoutBonuses,
  getUpgradeCost,
  loadSave,
  persistSave,
  type SaveData,
} from './storage/saveStore.ts';
import { InputManager } from './ui/inputManager.ts';
import { renderScreen, type ResultInfo, type ScreenName, type UIState } from './ui/screens.ts';
import { TouchControls } from './ui/touchControls.ts';

class MemeFightApp {
  private canvas: HTMLCanvasElement;
  private hudLayer: HTMLElement;
  private screenLayer: HTMLElement;
  private touchLayer: HTMLElement;
  private toastEl: HTMLElement;

  private renderer: CanvasRenderer;
  private sound = new SoundEngine();
  private input: InputManager;
  private touchControls: TouchControls;
  private save: SaveData;

  private engine: FightEngine;
  private ai0 = new FighterAI(101);
  private ai1 = new FighterAI(202);
  private online: OnlineClient;

  private remoteInputs = new Map<number, number>();
  private lastOnlineTickSent = -1;
  private currentMatch: MatchConfig;
  private currentCampaignKey = 'skill_issue_dojo';
  private currentCampaignReward = 120;
  private resultShown = false;

  private uiState: UIState;
  private toastTimer: number | null = null;
  private accumulator = 0;
  private lastFrameTime = 0;

  // Cached HUD DOM refs
  private hudBuilt = false;
  private hudRefs: Record<string, HTMLElement | null> = {};
  private lastHudPortraitKey: [string, string] = ['', ''];

  constructor() {
    this.canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.hudLayer = document.getElementById('hud-layer')!;
    this.screenLayer = document.getElementById('screen-layer')!;
    this.touchLayer = document.getElementById('touch-layer')!;
    this.toastEl = document.getElementById('toast')!;

    this.save = loadSave();
    this.sound.setMuted(this.save.muted);

    this.renderer = new CanvasRenderer(this.canvas);
    this.touchControls = new TouchControls((bits) => {
      this.sound.unlock();
      this.input.setTouchBits(bits);
    });
    this.touchLayer.appendChild(this.touchControls.el);

    this.input = new InputManager((isTouch) => {
      this.updateTouchVisibility(isTouch);
    });

    this.online = new OnlineClient({
      getLang: () => this.save.lang,
      onLobbyUpdate: (lobby) => {
        this.uiState.onlineLobby = lobby;
        if (this.uiState.screen === 'vs') this.refreshScreen();
        if (this.hudRefs.ping) {
          this.hudRefs.ping.textContent = `${lobby.pingMs}ms`;
        }
      },
      onMatchStart: (lobby) => {
        this.uiState.onlineLobby = lobby;
        this.remoteInputs.clear();
        this.lastOnlineTickSent = -1;
        this.startMatch({
          mode: 'online',
          stageId: lobby.stageId,
          p1: { fighterId: lobby.fighters[0] },
          p2: { fighterId: lobby.fighters[1] },
        });
        this.showToast(t(this.save.lang, 'olMatchStarted'));
      },
      onRemoteInput: (tick, bits) => {
        this.remoteInputs.set(tick, bits);
      },
      onSnapshot: (snap) => {
        if (this.currentMatch.mode === 'online' && this.online.lobby.role === 'guest') {
          this.engine.importSnapshot(snap);
        }
      },
      onOpponentLeft: () => {
        if (this.uiState.screen === 'playing' && this.currentMatch.mode === 'online') {
          this.showToast(t(this.save.lang, 'olMatchLeft'));
          this.goScreen('vs');
        }
      },
      onError: (msg) => this.showToast(msg),
    });

    this.uiState = {
      screen: 'title',
      controlsReturnTo: 'title',
      save: this.save,
      campaignChapter: 0,
      selectedChapterKey: 'skill_issue_dojo',
      selectedStageId: 'skill_issue_dojo',
      hardMode: false,
      vsTab: 'cpu',
      vsGroup: 'all',
      vsSearch: '',
      vsP1: 'nooby',
      vsP2: 'trollo',
      vsPickingSlot: 0,
      vsStageId: 'skill_issue_dojo',
      vsDifficulty: 'pro',
      commandGroup: 'all',
      commandFighterId: 'nooby',
      onlineLobby: this.online.lobby,
      donateTab: this.save.lang === 'vi' ? 'vn' : 'intl',
      result: null,
    };

    // Background live sparring demo
    this.currentMatch = {
      mode: 'demo',
      stageId: 'oiia_disco',
      p1: { fighterId: 'nooby', weaponId: 'bamboo_staff' },
      p2: { fighterId: 'chad_x', weaponId: 'mewing_gauntlets' },
      aiDifficulty: 'pro',
    };
    this.engine = new FightEngine(this.currentMatch);

    window.addEventListener('resize', () => this.renderer.resize());
    window.addEventListener('pointerdown', () => this.sound.unlock(), { once: false });
    window.addEventListener('keydown', (e) => {
      this.sound.unlock();
      if (e.code === 'Escape' && this.uiState.screen === 'playing' && this.currentMatch.mode !== 'online') {
        this.goScreen('paused');
      } else if (e.code === 'Escape' && this.uiState.screen === 'paused') {
        this.goScreen('playing');
      }
    });

    this.buildHud();
    this.refreshScreen();
    this.lastFrameTime = performance.now();
    requestAnimationFrame(this.loop);
  }

  private fallbackCopy(text: string): void {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // Ignore copy failure in restricted sandboxes
    }
    document.body.removeChild(ta);
  }

  private showToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimer !== null) clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.toastEl.classList.add('hidden'), 2600);
  }

  private updateTouchVisibility(forceTouch?: boolean): void {
    const isPlaying = this.uiState.screen === 'playing';
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const shouldShow =
      isPlaying &&
      this.currentMatch.mode !== 'local_2p' &&
      (forceTouch ?? (this.input.isTouchMode || hasTouch));
    this.touchControls.setVisible(shouldShow);
    if (this.hudRefs['key-hint']) {
      const showHint = isPlaying && !shouldShow;
      this.hudRefs['key-hint'].classList.toggle('hidden', !showHint);
    }
  }

  private goScreen(screen: ScreenName): void {
    this.uiState.screen = screen;
    this.hudLayer.classList.toggle('hidden', screen !== 'playing' && screen !== 'paused');
    if (screen === 'title' && this.currentMatch.mode !== 'demo') {
      this.startMatch({
        mode: 'demo',
        stageId: 'oiia_disco',
        p1: { fighterId: 'nooby', weaponId: 'bamboo_staff' },
        p2: { fighterId: 'chad_x', weaponId: 'mewing_gauntlets' },
        aiDifficulty: 'pro',
      }, false);
    }
    this.refreshScreen();
    this.updateTouchVisibility();
  }

  private startMatch(cfg: MatchConfig, enterPlaying = true): void {
    this.currentMatch = cfg;
    this.engine = new FightEngine(cfg);
    this.renderer.vfx.clear();
    this.resultShown = false;
    this.ai0 = new FighterAI(Math.floor(Math.random() * 99999));
    this.ai1 = new FighterAI(Math.floor(Math.random() * 99999));
    this.updateHudNames();
    if (enterPlaying) {
      this.uiState.screen = 'playing';
      this.hudLayer.classList.remove('hidden');
      this.refreshScreen();
      this.updateTouchVisibility();
    }
  }

  private startCampaignFight(
    key: string,
    stageId: StageId,
    bossId: FighterId,
    hard: boolean,
    reward: number,
    difficulty: AIDifficulty
  ): void {
    const bonuses = getNoobyLoadoutBonuses(this.save);
    this.uiState.selectedChapterKey = key;
    this.uiState.selectedStageId = stageId;
    this.uiState.hardMode = hard;
    this.currentCampaignKey = key;
    this.currentCampaignReward = reward;
    this.startMatch({
      mode: 'campaign',
      stageId,
      isHardMode: hard,
      aiDifficulty: difficulty,
      p1: {
        fighterId: 'nooby',
        weaponId: this.save.equippedWeapon,
        hpBonus: bonuses.hpBonus,
        attackScaleBonus: bonuses.attackScaleBonus,
        rizzGainMult: bonuses.rizzGainMult,
      },
      p2: {
        fighterId: bossId,
        hpBonus: hard ? 55 : 0,
        attackScaleBonus: hard ? 0.14 : 0,
      },
    });
  }

  private refreshScreen(): void {
    this.uiState.save = this.save;
    renderScreen(this.screenLayer, this.uiState, {
      click: () => {
        this.sound.unlock();
        this.sound.click();
      },
      go: (s) => this.goScreen(s),
      openControls: (from) => {
        this.uiState.controlsReturnTo = from;
        this.goScreen('controls');
      },
      toggleMute: () => {
        this.save.muted = !this.save.muted;
        this.sound.setMuted(this.save.muted);
        persistSave(this.save);
        this.refreshScreen();
      },
      toggleLang: () => {
        this.save.lang = this.save.lang === 'vi' ? 'en' : 'vi';
        document.documentElement.lang = this.save.lang;
        persistSave(this.save);
        if (!this.online.lobby.connected) {
          this.online.lobby.statusText = t(this.save.lang, 'olDisconnected');
        }
        if (this.hudRefs['key-hint']) {
          this.hudRefs['key-hint'].textContent = t(this.save.lang, 'keyHintBar');
        }
        this.refreshScreen();
      },
      selectCampaignChapter: (chIdx) => {
        this.uiState.campaignChapter = chIdx;
        const first = CAMPAIGN_CHAPTERS[chIdx]?.stages[0];
        if (first) {
          this.uiState.selectedChapterKey = first.key;
          this.uiState.selectedStageId = first.stageId;
        }
        this.refreshScreen();
      },
      selectCampaignStage: (key, stageId) => {
        this.uiState.selectedChapterKey = key;
        this.uiState.selectedStageId = stageId;
        this.refreshScreen();
      },
      toggleHardMode: () => {
        this.uiState.hardMode = !this.uiState.hardMode;
        this.refreshScreen();
      },
      startCampaignFight: (key, stageId, bossId, hard, reward, diff) =>
        this.startCampaignFight(key, stageId, bossId, hard, reward, diff),
      equipWeapon: (w) => {
        this.save.equippedWeapon = w;
        persistSave(this.save);
        this.showToast(t(this.save.lang, 'toastEquipped', { name: getWeaponText(this.save.lang, w).name }));
        this.refreshScreen();
      },
      buyUpgrade: (stat) => {
        const key = stat === 'hp' ? 'hpLevel' : stat === 'atk' ? 'atkLevel' : 'rizzLevel';
        const lv = this.save[key];
        const cost = getUpgradeCost(lv);
        if (lv < 5 && this.save.coins >= cost) {
          this.save.coins -= cost;
          this.save[key] = lv + 1;
          persistSave(this.save);
          this.showToast(t(this.save.lang, 'toastUpgraded', { lv: lv + 1 }));
          this.refreshScreen();
        }
      },
      setVsTab: (tab) => {
        this.uiState.vsTab = tab;
        this.refreshScreen();
      },
      setVsGroup: (grp) => {
        this.uiState.vsGroup = grp;
        this.refreshScreen();
      },
      setVsSearch: (q) => {
        this.uiState.vsSearch = q;
        this.refreshScreen();
        const el = document.querySelector<HTMLInputElement>('#vs-search');
        if (el) {
          el.focus();
          el.setSelectionRange(q.length, q.length);
        }
      },
      pickVsFighter: (id: FighterId) => {
        if (this.uiState.vsTab === 'online') {
          this.online.sendSelect(id, this.uiState.vsStageId);
        } else if (this.uiState.vsPickingSlot === 0) {
          this.uiState.vsP1 = id;
          this.uiState.vsPickingSlot = 1;
        } else {
          this.uiState.vsP2 = id;
          this.uiState.vsPickingSlot = 0;
        }
        this.refreshScreen();
      },
      setVsPickingSlot: (slot) => {
        this.uiState.vsPickingSlot = slot;
        this.refreshScreen();
      },
      setVsStage: (id) => {
        this.uiState.vsStageId = id;
      },
      setVsDifficulty: (d) => {
        this.uiState.vsDifficulty = d;
      },
      setCommandGroup: (grp) => {
        this.uiState.commandGroup = grp;
        this.refreshScreen();
      },
      setCommandFighter: (id) => {
        this.uiState.commandFighterId = id;
        this.refreshScreen();
      },
      toggleUnlockAllVs: () => {
        this.save.unlockAllVs = !this.save.unlockAllVs;
        persistSave(this.save);
        this.refreshScreen();
      },
      startVsMatch: () => {
        this.startMatch({
          mode: this.uiState.vsTab === 'local' ? 'local_2p' : 'vs_cpu',
          stageId: this.uiState.vsStageId,
          aiDifficulty: this.uiState.vsDifficulty,
          p1: { fighterId: this.uiState.vsP1 },
          p2: { fighterId: this.uiState.vsP2 },
        });
      },
      onlineCreate: (serverUrl) => {
        this.save.onlineServerUrl = serverUrl.trim();
        persistSave(this.save);
        const code = generateRoomCode();
        this.online.connect(serverUrl, code, 'create');
      },
      onlineJoin: (serverUrl, code) => {
        if (!code.trim()) {
          this.showToast(t(this.save.lang, 'olErrCodeEmpty'));
          return;
        }
        this.save.onlineServerUrl = serverUrl.trim();
        persistSave(this.save);
        this.online.connect(serverUrl, code.trim().toUpperCase(), 'join');
      },
      onlineCopyCode: () => {
        const code = this.online.lobby.roomCode;
        navigator.clipboard?.writeText(code).catch(() => {});
        this.showToast(t(this.save.lang, 'olCopied', { code }));
      },
      onlineToggleReady: () => {
        const idx = this.online.lobby.role === 'host' ? 0 : 1;
        this.online.sendReady(!this.online.lobby.ready[idx]);
      },
      onlineLeave: () => {
        this.online.disconnect();
        this.refreshScreen();
      },
      resumeMatch: () => this.goScreen('playing'),
      rematch: () => {
        if (this.currentMatch.mode === 'online') {
          this.online.sendRematch();
          this.showToast(t(this.save.lang, 'olRematchSent'));
        } else {
          this.startMatch({ ...this.currentMatch });
        }
      },
      quitToMenu: () => {
        if (this.currentMatch.mode === 'online') {
          this.online.disconnect();
        }
        this.goScreen(this.currentMatch.mode === 'campaign' ? 'campaign' : 'title');
      },
      openDonate: () => {
        this.uiState.donateTab = this.save.lang === 'vi' ? 'vn' : 'intl';
        this.goScreen('donate');
      },
      setDonateTab: (tab) => {
        this.uiState.donateTab = tab;
        this.refreshScreen();
      },
      copyDonateText: (text, toastMsg) => {
        const done = () => this.showToast(toastMsg);
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(() => {
            this.fallbackCopy(text);
            done();
          });
        } else {
          this.fallbackCopy(text);
          done();
        }
      },
    });
  }

  private buildHud(): void {
    if (this.hudBuilt) return;
    this.hudBuilt = true;
    this.hudLayer.innerHTML = `
      <div class="hud-top">
        <div class="hud-fighter-wrap left">
          <canvas class="hud-portrait" id="hud-portrait-0" width="68" height="68"></canvas>
          <div class="hud-fighter left">
            <div class="hud-name-row">
              <span id="hud-name-0">NOOBY</span>
              <span class="round-orbs">
                <span class="orb" id="orb-0-0"></span>
                <span class="orb" id="orb-0-1"></span>
              </span>
              <span class="ult-ready-tag hidden" id="ult-tag-0">ULT!</span>
            </div>
            <div class="bar-frame">
              <div class="hp-trail" id="hp-trail-0"></div>
              <div class="hp-fill" id="hp-fill-0"></div>
            </div>
            <div class="sub-bars">
              <div class="mini-bar"><div class="fill-guard" id="guard-0"></div></div>
              <div class="mini-bar" id="rizz-wrap-0"><div class="rizz-notch"></div><div class="fill-rizz" id="rizz-0"></div></div>
            </div>
            <div class="combo-badge" id="combo-0"></div>
          </div>
        </div>

        <div class="hud-center">
          <div class="timer-box" id="hud-timer">99</div>
          <div class="hud-mini-actions">
            <button class="comic-btn dark small" id="hud-pause" style="padding:3px 9px;font-size:0.75rem">II</button>
          </div>
          <div class="ping-badge hidden" id="hud-ping">0ms</div>
        </div>

        <div class="hud-fighter-wrap right">
          <canvas class="hud-portrait" id="hud-portrait-1" width="68" height="68"></canvas>
          <div class="hud-fighter right">
            <div class="hud-name-row">
              <span class="ult-ready-tag hidden" id="ult-tag-1">ULT!</span>
              <span class="round-orbs">
                <span class="orb" id="orb-1-0"></span>
                <span class="orb" id="orb-1-1"></span>
              </span>
              <span id="hud-name-1">TROLLO</span>
            </div>
            <div class="bar-frame">
              <div class="hp-trail" id="hp-trail-1"></div>
              <div class="hp-fill" id="hp-fill-1"></div>
            </div>
            <div class="sub-bars" style="justify-content:flex-end">
              <div class="mini-bar" id="rizz-wrap-1"><div class="rizz-notch"></div><div class="fill-rizz" id="rizz-1"></div></div>
              <div class="mini-bar"><div class="fill-guard" id="guard-1"></div></div>
            </div>
            <div class="combo-badge" id="combo-1"></div>
          </div>
        </div>
      </div>
      <div class="key-hint-bar hidden" id="key-hint">${t(this.save.lang, 'keyHintBar')}</div>
    `;
    this.hudLayer.querySelector('#hud-pause')?.addEventListener('click', () => {
      if (this.currentMatch.mode === 'online') {
        this.online.disconnect();
        this.goScreen('vs');
      } else {
        this.goScreen('paused');
      }
    });

    for (const id of [
      'hud-name-0', 'hud-name-1',
      'hud-portrait-0', 'hud-portrait-1',
      'ult-tag-0', 'ult-tag-1',
      'combo-0', 'combo-1',
      'hp-fill-0', 'hp-fill-1',
      'hp-trail-0', 'hp-trail-1',
      'guard-0', 'guard-1',
      'rizz-0', 'rizz-1',
      'rizz-wrap-0', 'rizz-wrap-1',
      'orb-0-0', 'orb-0-1', 'orb-1-0', 'orb-1-1',
      'hud-timer', 'hud-ping', 'key-hint',
    ]) {
      this.hudRefs[id] = document.getElementById(id);
    }
    this.updateHudNames();
  }

  private updateHudNames(): void {
    if (this.hudRefs['hud-name-0']) {
      this.hudRefs['hud-name-0'].textContent = FIGHTERS[this.engine.fighters[0].id].name;
    }
    if (this.hudRefs['hud-name-1']) {
      this.hudRefs['hud-name-1'].textContent = FIGHTERS[this.engine.fighters[1].id].name;
    }
    if (this.hudRefs['hud-ping']) {
      this.hudRefs['hud-ping'].classList.toggle('hidden', this.currentMatch.mode !== 'online');
    }
  }

  private updateHud(): void {
    const [f0, f1] = this.engine.fighters;
    const setPct = (key: string, pct: number) => {
      const el = this.hudRefs[key];
      if (el) el.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    };
    const p0 = (f0.hp / f0.maxHp) * 100;
    const p1 = (f1.hp / f1.maxHp) * 100;
    setPct('hp-fill-0', p0);
    setPct('hp-trail-0', p0);
    setPct('hp-fill-1', p1);
    setPct('hp-trail-1', p1);
    setPct('guard-0', (f0.guard / f0.maxGuard) * 100);
    setPct('guard-1', (f1.guard / f1.maxGuard) * 100);
    setPct('rizz-0', (f0.rizz / f0.maxRizz) * 100);
    setPct('rizz-1', (f1.rizz / f1.maxRizz) * 100);

    this.hudRefs['rizz-wrap-0']?.classList.toggle('rizz-ready', f0.rizz >= 50);
    this.hudRefs['rizz-wrap-1']?.classList.toggle('rizz-ready', f1.rizz >= 50);
    for (let i = 0; i < 2; i++) {
      const f = this.engine.fighters[i];
      const tag = this.hudRefs[`ult-tag-${i}`];
      if (tag) {
        tag.classList.toggle('hidden', f.rizz < 50);
        tag.textContent = f.rizz >= 100 ? 'LV.3!' : 'LV.1';
      }
    }

    // Dynamic combo counters
    if (this.hudRefs['combo-0']) {
      this.hudRefs['combo-0'].textContent = f0.comboCount >= 2 ? t(this.save.lang, 'comboText', { n: f0.comboCount }) : '';
    }
    if (this.hudRefs['combo-1']) {
      this.hudRefs['combo-1'].textContent = f1.comboCount >= 2 ? t(this.save.lang, 'comboText', { n: f1.comboCount }) : '';
    }

    // Dynamic mood-reactive HUD comic portraits (only redraw on change)
    for (let i = 0; i < 2; i++) {
      const f = this.engine.fighters[i];
      const mood = getFaceMood(f);
      const key = `${f.id}:${mood}`;
      if (this.lastHudPortraitKey[i] !== key) {
        this.lastHudPortraitKey[i] = key;
        const c = this.hudRefs[`hud-portrait-${i}`] as HTMLCanvasElement | null;
        const ctx = c?.getContext('2d');
        if (c && ctx) {
          ctx.clearRect(0, 0, c.width, c.height);
          ctx.save();
          ctx.translate(c.width * 0.5, c.height * 0.56);
          ctx.scale((i === 0 ? 1 : -1) * 0.86, 0.86);
          drawMemeHead(ctx, f.id, mood, 29);
          ctx.restore();
        }
      }
    }

    this.hudRefs['orb-0-0']?.classList.toggle('won', f0.roundsWon >= 1);
    this.hudRefs['orb-0-1']?.classList.toggle('won', f0.roundsWon >= 2);
    this.hudRefs['orb-1-0']?.classList.toggle('won', f1.roundsWon >= 1);
    this.hudRefs['orb-1-1']?.classList.toggle('won', f1.roundsWon >= 2);

    const secs = Math.ceil(this.engine.roundTimerFrames / 60);
    if (this.hudRefs['hud-timer']) this.hudRefs['hud-timer'].textContent = String(secs);

    // Light up mobile SUPER button when Lv.1 (50) or Lv.3 (100) is ready
    const mySlot = this.currentMatch.mode === 'online' && this.online.lobby.role === 'guest' ? 1 : 0;
    const myFighter = this.engine.fighters[mySlot];
    this.touchControls.setRizzState(myFighter.rizz);
  }

  private handleMatchOver(): void {
    if (this.resultShown) return;
    if (this.currentMatch.mode === 'demo') {
      // Loop demo silently
      this.startMatch({ ...this.currentMatch }, false);
      return;
    }
    this.resultShown = true;
    const winnerSlot = this.engine.winnerSlot ?? 0;
    const won =
      this.currentMatch.mode === 'online'
        ? winnerSlot === (this.online.lobby.role === 'host' ? 0 : 1)
        : winnerSlot === 0;

    const result: ResultInfo = {
      won,
      winnerName: FIGHTERS[this.engine.fighters[winnerSlot].id].name,
      mode: this.currentMatch.mode,
      coinReward: 0,
    };

    if (this.currentMatch.mode === 'campaign' && won) {
      const isStory = this.uiState.campaignChapter === 0;
      const st = STAGES[this.currentMatch.stageId];
      const hard = Boolean(this.currentMatch.isHardMode);
      result.coinReward = this.currentCampaignReward;
      this.save.coins += result.coinReward;

      if (isStory) {
        if (hard) {
          if (!this.save.clearedHard.includes(st.id)) this.save.clearedHard.push(st.id);
        } else if (!this.save.clearedNormal.includes(st.id)) {
          this.save.clearedNormal.push(st.id);
        }
        if (!this.save.unlockedWeapons.includes(st.weaponUnlock)) {
          this.save.unlockedWeapons.push(st.weaponUnlock);
          result.unlockedWeaponName = getWeaponText(this.save.lang, st.weaponUnlock).name;
        }
        if (!this.save.unlockedFighters.includes(st.bossId)) {
          this.save.unlockedFighters.push(st.bossId);
          result.unlockedFighterName = FIGHTERS[st.bossId].name;
        }
        const nextIdx = st.index + 1;
        if (nextIdx < STAGE_ORDER.length) {
          result.nextStageId = STAGE_ORDER[nextIdx];
        }
      } else {
        if (!this.save.clearedChapterStages.includes(this.currentCampaignKey)) {
          this.save.clearedChapterStages.push(this.currentCampaignKey);
        }
      }
      persistSave(this.save);
    }

    this.uiState.result = result;
    this.goScreen('result');
  }

  private getStepInputs(): [number, number] {
    const mode = this.currentMatch.mode;
    if (mode === 'demo') {
      return [
        this.ai0.getInput(this.engine, 0, 'pro'),
        this.ai1.getInput(this.engine, 1, 'pro'),
      ];
    }
    if (mode === 'local_2p') {
      return [this.input.getP1Input(), this.input.getP2Input()];
    }
    if (mode === 'online') {
      const localBits = this.input.getCombinedSinglePlayerInput();
      const tick = this.engine.tick;
      if (tick !== this.lastOnlineTickSent) {
        this.lastOnlineTickSent = tick;
        this.online.sendInput(tick, localBits);
      }
      const remoteBits = this.remoteInputs.get(tick - 1) ?? this.remoteInputs.get(tick - 2) ?? 0;
      if (this.online.lobby.role === 'host') {
        if (tick % 12 === 0) {
          this.online.sendSnapshot(this.engine.exportSnapshot());
        }
        return [localBits, remoteBits];
      }
      return [remoteBits, localBits];
    }
    // Campaign / VS CPU
    return [
      this.input.getCombinedSinglePlayerInput(),
      this.ai1.getInput(this.engine, 1, this.currentMatch.aiDifficulty ?? 'pro'),
    ];
  }

  private loop = (now: number): void => {
    const rawDt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;

    if (this.uiState.screen !== 'paused') {
      this.accumulator += rawDt;
      while (this.accumulator >= FIXED_DT) {
        const [i0, i1] = this.getStepInputs();
        this.engine.step(i0, i1);
        const events = this.engine.drainEvents();
        if (events.length > 0) {
          this.renderer.processEvents(events);
          if (this.uiState.screen === 'playing') {
            this.sound.playEvents(events);
          }
        }
        if (this.engine.phase === 'match_over') {
          this.handleMatchOver();
        }
        this.accumulator -= FIXED_DT;
      }
    }

    this.renderer.render(this.engine, rawDt);
    if (this.uiState.screen === 'playing') {
      this.updateHud();
    }

    requestAnimationFrame(this.loop);
  };
}

new MemeFightApp();
