import { FIGHTER_ORDER, FIGHTERS } from '../data/fighters.ts';
import { CAMPAIGN_CHAPTERS, STAGES, STAGE_ORDER } from '../data/stages.ts';
import { SUPPORT_CONFIG } from '../data/support.ts';
import type { AIDifficulty, FighterGroup, FighterId, StageId, WeaponId } from '../data/types.ts';
import { WEAPON_ORDER, WEAPONS } from '../data/weapons.ts';
import { getFighterText, getStageText, getWeaponText, t } from '../i18n/translations.ts';
import type { OnlineLobbyState } from '../net/onlineClient.ts';
import { drawMemeHead, renderFighter } from '../render/characterRenderer.ts';
import { createFighter } from '../sim/fighter.ts';
import { solveSkeleton } from '../sim/skeleton.ts';
import { getUpgradeCost, type SaveData } from '../storage/saveStore.ts';

export type ScreenName =
  | 'title'
  | 'campaign'
  | 'armory'
  | 'vs'
  | 'controls'
  | 'donate'
  | 'playing'
  | 'paused'
  | 'result';

export type VsTab = 'cpu' | 'local' | 'online';
export type DonateTab = 'vn' | 'intl';

export interface ResultInfo {
  won: boolean;
  winnerName: string;
  mode: string;
  coinReward: number;
  unlockedWeaponName?: string;
  unlockedFighterName?: string;
  nextStageId?: StageId;
}

export interface UIState {
  screen: ScreenName;
  controlsReturnTo: 'title' | 'paused';
  save: SaveData;
  campaignChapter: number;
  selectedChapterKey: string;
  selectedStageId: StageId;
  hardMode: boolean;
  vsTab: VsTab;
  vsGroup: FighterGroup | 'all';
  vsSearch: string;
  vsP1: FighterId;
  vsP2: FighterId;
  vsPickingSlot: 0 | 1;
  vsStageId: StageId;
  vsDifficulty: AIDifficulty;
  commandGroup: FighterGroup | 'all';
  commandFighterId: FighterId;
  onlineLobby: OnlineLobbyState;
  donateTab: DonateTab;
  result: ResultInfo | null;
}

export interface UIActions {
  click: () => void;
  go: (screen: ScreenName) => void;
  openControls: (from: 'title' | 'paused') => void;
  toggleMute: () => void;
  toggleLang: () => void;
  selectCampaignChapter: (chIdx: number) => void;
  selectCampaignStage: (key: string, stageId: StageId) => void;
  toggleHardMode: () => void;
  startCampaignFight: (key: string, stageId: StageId, bossId: FighterId, hard: boolean, reward: number, diff: AIDifficulty) => void;
  equipWeapon: (w: WeaponId) => void;
  buyUpgrade: (stat: 'hp' | 'atk' | 'rizz') => void;
  setVsTab: (tab: VsTab) => void;
  setVsGroup: (grp: FighterGroup | 'all') => void;
  setVsSearch: (q: string) => void;
  pickVsFighter: (id: FighterId) => void;
  setVsPickingSlot: (slot: 0 | 1) => void;
  setVsStage: (id: StageId) => void;
  setVsDifficulty: (d: AIDifficulty) => void;
  setCommandGroup: (grp: FighterGroup | 'all') => void;
  setCommandFighter: (id: FighterId) => void;
  toggleUnlockAllVs: () => void;
  startVsMatch: () => void;
  onlineCreate: (serverUrl: string) => void;
  onlineJoin: (serverUrl: string, code: string) => void;
  onlineCopyCode: () => void;
  onlineToggleReady: () => void;
  onlineLeave: () => void;
  resumeMatch: () => void;
  rematch: () => void;
  quitToMenu: () => void;
  openDonate: () => void;
  setDonateTab: (tab: DonateTab) => void;
  copyDonateText: (text: string, toastMsg: string) => void;
}

function drawPortraitInto(canvas: HTMLCanvasElement, fighterId: FighterId): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(canvas.width * 0.5, canvas.height * 0.56);
  const scale = (canvas.width / 82) * 0.96;
  ctx.scale(scale, scale);
  drawMemeHead(ctx, fighterId, 'normal', 29);
  ctx.restore();
}

function drawFullBodyInto(
  canvas: HTMLCanvasElement,
  fighterId: FighterId,
  facing: 1 | -1,
  weaponId?: WeaponId
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const f = createFighter(0, { fighterId, weaponId }, 120, facing);
  f.y = 200;
  f.state = 'idle';
  f.stateFrame = 12;
  const pose = solveSkeleton(f, null);
  const scale = canvas.height / 260;
  ctx.save();
  ctx.translate(canvas.width * 0.5, canvas.height * 0.92);
  ctx.scale(scale, scale);
  ctx.translate(-120, -200);
  renderFighter(ctx, f, pose);
  ctx.restore();
}

function drawVsFaceOff(canvas: HTMLCanvasElement, p1: FighterId, p2: FighterId): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const scale = canvas.height / 260;

  const drawSide = (fid: FighterId, cx: number, facing: 1 | -1) => {
    const f = createFighter(facing === 1 ? 0 : 1, { fighterId: fid }, 120, facing);
    f.y = 200;
    f.state = 'idle';
    f.stateFrame = 10;
    const pose = solveSkeleton(f, null);
    ctx.save();
    ctx.translate(cx, canvas.height * 0.92);
    ctx.scale(scale, scale);
    ctx.translate(-120, -200);
    renderFighter(ctx, f, pose);
    ctx.restore();
  };

  drawSide(p1, canvas.width * 0.25, 1);
  drawSide(p2, canvas.width * 0.75, -1);
}

function drawArmoryPreview(canvas: HTMLCanvasElement, weaponId: WeaponId): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const f = createFighter(0, { fighterId: 'nooby', weaponId }, 120, 1);
  f.y = 200;
  f.state = 'victory';
  f.stateFrame = 10;
  const pose = solveSkeleton(f, null);
  const scale = canvas.height / 260;
  ctx.save();
  ctx.translate(canvas.width * 0.5, canvas.height * 0.92);
  ctx.scale(scale, scale);
  ctx.translate(-120, -200);
  renderFighter(ctx, f, pose);
  ctx.restore();
}

export function renderScreen(root: HTMLElement, state: UIState, actions: UIActions): void {
  const { screen, save } = state;
  const lang = save.lang;

  if (screen === 'playing') {
    root.innerHTML = '';
    return;
  }

  if (screen === 'title') {
    root.innerHTML = `
      <div class="title-screen">
        <div class="title-top-bar">
          <div class="coin-pill">🪙 ${save.coins}</div>
          <div class="row">
            ${SUPPORT_CONFIG.enabled ? `<button class="comic-btn small" id="btn-donate">${t(lang, 'btnDonate')}</button>` : ''}
            <button class="comic-btn cyan small" id="btn-lang">${t(lang, 'langBtn')}</button>
            <button class="comic-btn dark small" id="btn-mute">${save.muted ? t(lang, 'soundOff') : t(lang, 'soundOn')}</button>
          </div>
        </div>
        <div class="title-hero">
          <div class="title-badge">${t(lang, 'titleBadge')}</div>
          <h1>MEME FIGHT<br/>DOJO OF RIZZ</h1>
          <p class="title-sub">${t(lang, 'titleSub')}</p>
        </div>
        <div class="title-menu">
          <button class="comic-btn primary" id="btn-campaign">${t(lang, 'btnCampaign')}</button>
          <button class="comic-btn cyan" id="btn-vs">${t(lang, 'btnVs')}</button>
          <button class="comic-btn" id="btn-armory">${t(lang, 'btnArmory')}</button>
          <button class="comic-btn dark" id="btn-controls">${t(lang, 'btnControls')}</button>
        </div>
      </div>
    `;
    root.querySelector('#btn-donate')?.addEventListener('click', () => { actions.click(); actions.openDonate(); });
    root.querySelector('#btn-lang')?.addEventListener('click', () => { actions.click(); actions.toggleLang(); });
    root.querySelector('#btn-mute')?.addEventListener('click', actions.toggleMute);
    root.querySelector('#btn-campaign')?.addEventListener('click', () => { actions.click(); actions.go('campaign'); });
    root.querySelector('#btn-vs')?.addEventListener('click', () => { actions.click(); actions.go('vs'); });
    root.querySelector('#btn-armory')?.addEventListener('click', () => { actions.click(); actions.go('armory'); });
    root.querySelector('#btn-controls')?.addEventListener('click', () => { actions.click(); actions.openControls('title'); });
    return;
  }

  if (screen === 'campaign') {
    const ch = CAMPAIGN_CHAPTERS[state.campaignChapter] ?? CAMPAIGN_CHAPTERS[0];
    const isStory = ch.id === 0;
    const selItem = ch.stages.find((s) => s.key === state.selectedChapterKey) ?? ch.stages[0];
    const sel = STAGES[selItem.stageId];
    const selTxt = getStageText(lang, selItem.stageId);
    const boss = FIGHTERS[selItem.bossId];
    const bossTxt = getFighterText(lang, selItem.bossId);
    const wUnlockTxt = getWeaponText(lang, sel.weaponUnlock);
    const allNormalCleared = STAGE_ORDER.every((id) => save.clearedNormal.includes(id));

    const chapterTabs = CAMPAIGN_CHAPTERS.map(
      (c) => `<button class="tab-btn ${c.id === ch.id ? 'active' : ''}" data-ch="${c.id}">${lang === 'en' ? c.titleEn : c.titleVi}</button>`
    ).join('');

    const nodesHtml = ch.stages.map((item, idx) => {
      const stTxt = getStageText(lang, item.stageId);
      const b = FIGHTERS[item.bossId];
      const prevCleared = !isStory || idx === 0 || save.clearedNormal.includes(STAGE_ORDER[idx - 1]);
      const clearedN = isStory
        ? save.clearedNormal.includes(item.stageId)
        : save.clearedChapterStages.includes(item.key);
      const clearedH = isStory && save.clearedHard.includes(item.stageId);
      const status = clearedH
        ? t(lang, 'statusSigmaClear')
        : clearedN
          ? t(lang, 'statusCleared')
          : prevCleared
            ? t(lang, 'statusReady')
            : t(lang, 'statusLocked');
      return `
        <button class="map-node ${selItem.key === item.key ? 'selected' : ''} ${!prevCleared ? 'locked' : ''}" data-key="${item.key}" data-stage="${item.stageId}" ${!prevCleared ? 'disabled' : ''} style="border-top: 5px solid ${ch.accent}">
          <div class="map-node-head">
            <canvas class="node-portrait" width="56" height="56" data-node-boss="${b.id}"></canvas>
            <div>
              <div class="node-idx">${t(lang, 'stagePrefix')} ${idx + 1}</div>
              <div class="node-boss">${b.name}</div>
            </div>
          </div>
          <div class="node-stage">${stTxt.name}</div>
          <div class="node-stars">${status}</div>
        </button>
      `;
    }).join('');

    const rewardCoins = isStory && state.hardMode ? sel.hardCoinReward : itemCoin(selItem, state.hardMode);
    root.innerHTML = `
      <div class="panel-screen">
        <div class="panel-header">
          <h2>${t(lang, 'campaign5Header')}</h2>
          <div class="row">
            <div class="coin-pill">🪙 ${save.coins}</div>
            <button class="comic-btn cyan small" id="btn-lang">${t(lang, 'langBtn')}</button>
            <button class="comic-btn small ${state.hardMode ? 'purple' : 'dark'}" id="btn-hard" ${isStory && !allNormalCleared ? `disabled title="${t(lang, 'hardLockTitle')}"` : ''}>
              ${state.hardMode ? t(lang, 'modeHard') : t(lang, 'modeNormal')}
            </button>
            <button class="comic-btn dark small" id="btn-back">${t(lang, 'back')}</button>
          </div>
        </div>
        <div class="tab-row">${chapterTabs}</div>
        <div class="panel-body">
          <div class="map-grid">${nodesHtml}</div>
          <div class="boss-preview">
            <canvas id="boss-full-canvas" class="boss-full-preview" width="320" height="170"></canvas>
            <div class="preview-head-row">
              <canvas id="boss-portrait" class="portrait-canvas" width="96" height="96" style="width:58px;height:58px"></canvas>
              <div>
                <div class="preview-title">${boss.name}</div>
                <div class="preview-sub">${bossTxt.title}</div>
                <div class="preview-sub" style="color:#FFE047">${selTxt.name}</div>
              </div>
            </div>
            <div class="preview-quote">"${bossTxt.quote}"</div>
            <div style="font-size:0.86rem;color:#e2e8f0;line-height:1.4">${selTxt.tagline}</div>
            <div class="reward-row">
              <span class="tag">🪙 +${rewardCoins}</span>
              ${isStory ? `<span class="tag">⚔ ${wUnlockTxt.name}</span>` : ''}
              <span class="tag">ULT: ${boss.ultName}</span>
            </div>
            <div style="margin-top:auto;display:flex;gap:8px">
              <button class="comic-btn dark small" id="btn-to-armory" style="flex:1">${t(lang, 'btnArmory')}</button>
              <button class="comic-btn primary" id="btn-fight" style="flex:1.6">${t(lang, 'btnFight')}</button>
            </div>
          </div>
        </div>
      </div>
    `;
    const pc = root.querySelector<HTMLCanvasElement>('#boss-portrait');
    if (pc) drawPortraitInto(pc, boss.id);
    const bfc = root.querySelector<HTMLCanvasElement>('#boss-full-canvas');
    if (bfc) drawFullBodyInto(bfc, boss.id, -1);
    root.querySelectorAll<HTMLCanvasElement>('canvas[data-node-boss]').forEach((c) => {
      drawPortraitInto(c, c.dataset.nodeBoss as FighterId);
    });

    root.querySelector('#btn-lang')?.addEventListener('click', () => { actions.click(); actions.toggleLang(); });
    root.querySelector('#btn-back')?.addEventListener('click', () => { actions.click(); actions.go('title'); });
    root.querySelector('#btn-to-armory')?.addEventListener('click', () => { actions.click(); actions.go('armory'); });
    root.querySelector('#btn-hard')?.addEventListener('click', () => { actions.click(); actions.toggleHardMode(); });
    root.querySelector('#btn-fight')?.addEventListener('click', () => {
      actions.click();
      actions.startCampaignFight(selItem.key, selItem.stageId, selItem.bossId, state.hardMode, rewardCoins, state.hardMode ? 'sigma' : selItem.difficulty);
    });
    root.querySelectorAll<HTMLButtonElement>('[data-ch]').forEach((btn) => {
      btn.addEventListener('click', () => { actions.click(); actions.selectCampaignChapter(Number(btn.dataset.ch)); });
    });
    root.querySelectorAll<HTMLButtonElement>('.map-node').forEach((btn) => {
      btn.addEventListener('click', () => {
        actions.click();
        actions.selectCampaignStage(btn.dataset.key!, btn.dataset.stage as StageId);
      });
    });
    return;
  }

  if (screen === 'armory') {
    const statRow = (key: 'hp' | 'atk' | 'rizz', label: string, lv: number, desc: string) => {
      const maxed = lv >= 5;
      const cost = getUpgradeCost(lv);
      return `
        <div class="stat-card">
          <div>
            <div class="stat-label">${label} <span class="stat-lv">Lv.${lv}/5</span></div>
            <div style="font-size:0.78rem;color:#cbd5e1">${desc}</div>
          </div>
          <button class="comic-btn small ${maxed ? 'dark' : ''}" data-up="${key}" ${maxed || save.coins < cost ? 'disabled' : ''}>
            ${maxed ? t(lang, 'max') : `🪙 ${cost}`}
          </button>
        </div>
      `;
    };

    const weaponsHtml = WEAPON_ORDER.map((wid) => {
      const w = WEAPONS[wid];
      const wt = getWeaponText(lang, wid);
      const unlocked = save.unlockedWeapons.includes(wid);
      const equipped = save.equippedWeapon === wid;
      const bossName = w.unlockBoss ? FIGHTERS[w.unlockBoss].name : '';
      return `
        <div class="weapon-card ${equipped ? 'equipped' : ''} ${!unlocked ? 'locked' : ''}">
          <div class="weapon-name">${wt.name}</div>
          <div class="weapon-desc">${wt.desc}</div>
          <div style="font-size:0.78rem;color:#7dd3fc;font-weight:700">
            DMG x${w.damageMult.toFixed(2)} · SPD x${w.speedMult.toFixed(2)} · ${t(lang, 'range')} ${w.reach}
          </div>
          <button class="comic-btn small ${equipped ? 'dark' : unlocked ? 'cyan' : 'dark'}" data-weapon="${wid}" ${!unlocked || equipped ? 'disabled' : ''}>
            ${equipped ? t(lang, 'equipped') : unlocked ? t(lang, 'equip') : t(lang, 'defeatBoss', { boss: bossName })}
          </button>
        </div>
      `;
    }).join('');

    root.innerHTML = `
      <div class="panel-screen">
        <div class="panel-header">
          <h2>${t(lang, 'armoryHeader')}</h2>
          <div class="row">
            <div class="coin-pill">🪙 ${save.coins}</div>
            <button class="comic-btn cyan small" id="btn-lang">${t(lang, 'langBtn')}</button>
            <button class="comic-btn dark small" id="btn-back">${t(lang, 'back')}</button>
          </div>
        </div>
        <div class="panel-body">
          <div class="armory-left">
            <canvas id="armory-canvas" class="armory-preview-canvas" width="240" height="220"></canvas>
            <div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:190px">
              ${statRow('hp', t(lang, 'statHp'), save.hpLevel, t(lang, 'statHpDesc'))}
              ${statRow('atk', t(lang, 'statAtk'), save.atkLevel, t(lang, 'statAtkDesc'))}
              ${statRow('rizz', t(lang, 'statRizz'), save.rizzLevel, t(lang, 'statRizzDesc'))}
            </div>
          </div>
          <div class="weapon-grid">${weaponsHtml}</div>
        </div>
      </div>
    `;

    const ac = root.querySelector<HTMLCanvasElement>('#armory-canvas');
    if (ac) drawArmoryPreview(ac, save.equippedWeapon);

    root.querySelector('#btn-lang')?.addEventListener('click', () => { actions.click(); actions.toggleLang(); });
    root.querySelector('#btn-back')?.addEventListener('click', () => { actions.click(); actions.go('campaign'); });
    root.querySelectorAll<HTMLButtonElement>('[data-weapon]').forEach((b) => {
      b.addEventListener('click', () => { actions.click(); actions.equipWeapon(b.dataset.weapon as WeaponId); });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-up]').forEach((b) => {
      b.addEventListener('click', () => { actions.click(); actions.buyUpgrade(b.dataset.up as 'hp' | 'atk' | 'rizz'); });
    });
    return;
  }

  if (screen === 'vs') {
    const canPick = (id: FighterId) => save.unlockAllVs || save.unlockedFighters.includes(id);
    const q = state.vsSearch.trim().toLowerCase();
    const visibleFighters = FIGHTER_ORDER.filter((id) => {
      const f = FIGHTERS[id];
      if (state.vsGroup !== 'all' && f.group !== state.vsGroup) return false;
      if (q && !f.name.toLowerCase().includes(q) && !f.id.includes(q)) return false;
      return true;
    });
    const grpCounts = {
      all: FIGHTER_ORDER.length,
      hot_trend: FIGHTER_ORDER.filter((fid) => FIGHTERS[fid].group === 'hot_trend').length,
      animals: FIGHTER_ORDER.filter((fid) => FIGHTERS[fid].group === 'animals').length,
      icons: FIGHTER_ORDER.filter((fid) => FIGHTERS[fid].group === 'icons').length,
      real_movies: FIGHTER_ORDER.filter((fid) => FIGHTERS[fid].group === 'real_movies').length,
    };
    const grpTabs = (['all', 'hot_trend', 'animals', 'icons', 'real_movies'] as const).map((g) => {
      const key = g === 'all' ? 'grpAll' : g === 'hot_trend' ? 'grpHot' : g === 'animals' ? 'grpAnimals' : g === 'icons' ? 'grpIcons' : 'grpReal';
      return `<button class="skill-chip ${state.vsGroup === g ? 'active' : ''}" data-vg="${g}">${t(lang, key, { n: grpCounts[g] })}</button>`;
    }).join('');
    const rosterHtml = visibleFighters.map((id) => {
      const f = FIGHTERS[id];
      const ok = canPick(id);
      const isP1 = state.vsTab === 'online'
        ? state.onlineLobby.fighters[state.onlineLobby.role === 'host' ? 0 : 1] === id
        : state.vsP1 === id;
      const isP2 = state.vsTab !== 'online' && state.vsP2 === id;
      return `
        <button class="roster-card ${isP1 ? 'p1' : ''} ${isP2 ? 'p2' : ''} ${!ok ? 'locked' : ''}" data-fid="${id}" ${!ok ? 'disabled' : ''}>
          <canvas width="64" height="64" data-portrait="${id}"></canvas>
          <div class="roster-name">${f.name}</div>
          <div style="font-size:0.7rem;font-weight:800;color:${isP1 ? '#FF4D6D' : isP2 ? '#22D3EE' : '#cbd5e1'}">${isP1 ? 'P1' : isP2 ? 'P2' : ok ? t(lang, 'cardPick') : '🔒'}</div>
        </button>
      `;
    }).join('');

    const stageOptions = STAGE_ORDER.map(
      (sid) => `<option value="${sid}" ${state.vsStageId === sid ? 'selected' : ''}>${getStageText(lang, sid).name}</option>`
    ).join('');

    const ol = state.onlineLobby;
    const myIdx = ol.role === 'host' ? 0 : 1;

    const tabPanel =
      state.vsTab === 'online'
        ? `
          <div class="online-box">
            <div class="row">
              <input id="ol-url" class="text-input url" value="${save.onlineServerUrl}" placeholder="wss://your-worker.workers.dev" />
              <button class="comic-btn small" id="btn-ol-create">${t(lang, 'olCreate')}</button>
              <input id="ol-code" class="text-input code" maxlength="6" placeholder="${t(lang, 'olCodePh')}" value="${ol.roomCode}" />
              <button class="comic-btn cyan small" id="btn-ol-join">${t(lang, 'olJoin')}</button>
            </div>
            <div class="row" style="justify-content:space-between">
              <div style="font-size:0.9rem;color:${ol.connected ? '#4ade80' : '#fbbf24'};font-weight:800">
                ${ol.statusText} ${ol.connected && ol.pingMs ? `· ${t(lang, 'olPing', { ms: ol.pingMs })}` : ''}
              </div>
              ${
                ol.connected
                  ? `<div class="row">
                      <button class="comic-btn dark small" id="btn-ol-copy">${t(lang, 'olCopy', { code: ol.roomCode })}</button>
                      <button class="comic-btn ${ol.ready[myIdx] ? 'dark' : 'primary'} small" id="btn-ol-ready" ${!ol.opponentConnected ? 'disabled' : ''}>
                        ${ol.ready[myIdx] ? t(lang, 'olUnready') : t(lang, 'olReady')}
                      </button>
                      <button class="comic-btn dark small" id="btn-ol-leave">${t(lang, 'olLeave')}</button>
                    </div>`
                  : ''
              }
            </div>
          </div>
        `
        : `
          <div class="row" style="justify-content:space-between">
            <div class="row">
              <button class="comic-btn small ${state.vsPickingSlot === 0 ? 'primary' : 'dark'}" id="btn-pick-p1">${t(lang, 'pickP1', { name: FIGHTERS[state.vsP1].name })}</button>
              <button class="comic-btn small ${state.vsPickingSlot === 1 ? 'cyan' : 'dark'}" id="btn-pick-p2">${t(lang, 'pickP2', { name: FIGHTERS[state.vsP2].name })}</button>
              <select id="vs-stage" class="text-input">${stageOptions}</select>
              ${
                state.vsTab === 'cpu'
                  ? `<select id="vs-diff" class="text-input">
                      <option value="noob" ${state.vsDifficulty === 'noob' ? 'selected' : ''}>${t(lang, 'botNoob')}</option>
                      <option value="pro" ${state.vsDifficulty === 'pro' ? 'selected' : ''}>${t(lang, 'botPro')}</option>
                      <option value="sigma" ${state.vsDifficulty === 'sigma' ? 'selected' : ''}>${t(lang, 'botSigma')}</option>
                    </select>`
                  : ''
              }
            </div>
            <button class="comic-btn primary" id="btn-vs-start">${t(lang, 'btnStartVs')}</button>
          </div>
        `;

    root.innerHTML = `
      <div class="panel-screen">
        <div class="panel-header">
          <h2>${t(lang, 'vsHeader')}</h2>
          <div class="row">
            <button class="comic-btn cyan small" id="btn-lang">${t(lang, 'langBtn')}</button>
            <button class="comic-btn small ${save.unlockAllVs ? 'purple' : 'dark'}" id="btn-unlock-all">
              ${save.unlockAllVs ? t(lang, 'unlockAllOn') : t(lang, 'unlockAllOff')}
            </button>
            <button class="comic-btn dark small" id="btn-back">${t(lang, 'back')}</button>
          </div>
        </div>
        <div class="panel-body">
          <div class="vs-content">
            <div class="tab-row">
              <button class="tab-btn ${state.vsTab === 'cpu' ? 'active' : ''}" data-tab="cpu">${t(lang, 'tabCpu')}</button>
              <button class="tab-btn ${state.vsTab === 'local' ? 'active' : ''}" data-tab="local">${t(lang, 'tabLocal')}</button>
              <button class="tab-btn ${state.vsTab === 'online' ? 'active' : ''}" data-tab="online">${t(lang, 'tabOnline')}</button>
            </div>
            <div class="vs-faceoff">
              <canvas id="vs-faceoff-canvas" width="760" height="160"></canvas>
              <div class="vs-emblem">VS</div>
            </div>
            <div class="filter-bar">
              <div class="row">${grpTabs}</div>
              <input id="vs-search" class="text-input" style="padding:5px 10px;width:165px" placeholder="${t(lang, 'searchPh')}" value="${state.vsSearch}" />
            </div>
            <div class="roster-scroll">
              <div class="roster-grid">${rosterHtml}</div>
            </div>
            ${tabPanel}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll<HTMLCanvasElement>('canvas[data-portrait]').forEach((c) => {
      drawPortraitInto(c, c.dataset.portrait as FighterId);
    });
    const fvc = root.querySelector<HTMLCanvasElement>('#vs-faceoff-canvas');
    if (fvc) {
      const f1 = state.vsTab === 'online' ? state.onlineLobby.fighters[0] : state.vsP1;
      const f2 = state.vsTab === 'online' ? state.onlineLobby.fighters[1] : state.vsP2;
      drawVsFaceOff(fvc, f1, f2);
    }
    root.querySelector('#btn-lang')?.addEventListener('click', () => { actions.click(); actions.toggleLang(); });
    root.querySelector('#btn-back')?.addEventListener('click', () => { actions.click(); actions.go('title'); });
    root.querySelector('#btn-unlock-all')?.addEventListener('click', () => { actions.click(); actions.toggleUnlockAllVs(); });
    root.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((b) => {
      b.addEventListener('click', () => { actions.click(); actions.setVsTab(b.dataset.tab as VsTab); });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-vg]').forEach((b) => {
      b.addEventListener('click', () => { actions.click(); actions.setVsGroup(b.dataset.vg as FighterGroup | 'all'); });
    });
    root.querySelector('#vs-search')?.addEventListener('input', (e) => {
      actions.setVsSearch((e.target as HTMLInputElement).value);
    });
    root.querySelectorAll<HTMLButtonElement>('.roster-card').forEach((b) => {
      b.addEventListener('click', () => { actions.click(); actions.pickVsFighter(b.dataset.fid as FighterId); });
    });
    root.querySelector('#btn-pick-p1')?.addEventListener('click', () => { actions.click(); actions.setVsPickingSlot(0); });
    root.querySelector('#btn-pick-p2')?.addEventListener('click', () => { actions.click(); actions.setVsPickingSlot(1); });
    root.querySelector('#vs-stage')?.addEventListener('change', (e) => {
      actions.setVsStage((e.target as HTMLSelectElement).value as StageId);
    });
    root.querySelector('#vs-diff')?.addEventListener('change', (e) => {
      actions.setVsDifficulty((e.target as HTMLSelectElement).value as AIDifficulty);
    });
    root.querySelector('#btn-vs-start')?.addEventListener('click', () => { actions.click(); actions.startVsMatch(); });

    const urlEl = root.querySelector<HTMLInputElement>('#ol-url');
    const codeEl = root.querySelector<HTMLInputElement>('#ol-code');
    root.querySelector('#btn-ol-create')?.addEventListener('click', () => {
      actions.click();
      actions.onlineCreate(urlEl?.value ?? save.onlineServerUrl);
    });
    root.querySelector('#btn-ol-join')?.addEventListener('click', () => {
      actions.click();
      actions.onlineJoin(urlEl?.value ?? save.onlineServerUrl, codeEl?.value ?? '');
    });
    root.querySelector('#btn-ol-copy')?.addEventListener('click', () => { actions.click(); actions.onlineCopyCode(); });
    root.querySelector('#btn-ol-ready')?.addEventListener('click', () => { actions.click(); actions.onlineToggleReady(); });
    root.querySelector('#btn-ol-leave')?.addEventListener('click', () => { actions.click(); actions.onlineLeave(); });
    return;
  }

  if (screen === 'controls') {
    const cf = FIGHTERS[state.commandFighterId];
    const cfTxt = getFighterText(lang, state.commandFighterId);
    const grpCounts = {
      all: FIGHTER_ORDER.length,
      hot_trend: FIGHTER_ORDER.filter((fid) => FIGHTERS[fid].group === 'hot_trend').length,
      animals: FIGHTER_ORDER.filter((fid) => FIGHTERS[fid].group === 'animals').length,
      icons: FIGHTER_ORDER.filter((fid) => FIGHTERS[fid].group === 'icons').length,
      real_movies: FIGHTER_ORDER.filter((fid) => FIGHTERS[fid].group === 'real_movies').length,
    };
    const grpTabs = (['all', 'hot_trend', 'animals', 'icons', 'real_movies'] as const).map((g) => {
      const key = g === 'all' ? 'grpAll' : g === 'hot_trend' ? 'grpHot' : g === 'animals' ? 'grpAnimals' : g === 'icons' ? 'grpIcons' : 'grpReal';
      return `<button class="skill-chip ${state.commandGroup === g ? 'active' : ''}" data-cg="${g}">${t(lang, key, { n: grpCounts[g] })}</button>`;
    }).join('');
    const cfList = FIGHTER_ORDER.filter((fid) => state.commandGroup === 'all' || FIGHTERS[fid].group === state.commandGroup);
    const tabsHtml = cfList.map(
      (fid) => `<button class="skill-chip ${state.commandFighterId === fid ? 'active' : ''}" data-cf="${fid}">${FIGHTERS[fid].name}</button>`
    ).join('');

    root.innerHTML = `
      <div class="panel-screen" style="max-width:960px">
        <div class="panel-header">
          <h2>${t(lang, 'controlsHeader')}</h2>
          <div class="row">
            <button class="comic-btn cyan small" id="btn-lang">${t(lang, 'langBtn')}</button>
            <button class="comic-btn dark small" id="btn-back">${t(lang, 'back')}</button>
          </div>
        </div>
        <div class="panel-body" style="flex-direction:column;gap:12px">
          <div class="controls-grid">
            <div class="controls-card">
              <div style="color:#ff4d6d;font-weight:900;margin-bottom:4px">${t(lang, 'p1Label')}</div>
              <div>${t(lang, 'p1Move', { keys: '<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>', roll: '<kbd>Shift</kbd>', d1: '<kbd>A</kbd>', d2: '<kbd>D</kbd>' })}</div>
              <div>${t(lang, 'p1Normals', { l: '<kbd>J</kbd>', m: '<kbd>K</kbd>', h: '<kbd>L</kbd>', la: '<kbd>S+L</kbd>' })}</div>
              <div>${t(lang, 'p1Skills', { u: '<kbd>U</kbd>', i: '<kbd>I</kbd>', o: '<kbd>O</kbd>' })}</div>
            </div>
            <div class="controls-card">
              <div style="color:#22d3ee;font-weight:900;margin-bottom:4px">${t(lang, 'p2Label')}</div>
              <div>${t(lang, 'p2Move', { keys: '<kbd>↑</kbd> <kbd>←</kbd> <kbd>↓</kbd> <kbd>→</kbd>', roll: '<kbd>RShift</kbd>', r2: '<kbd>Num0</kbd>' })}</div>
              <div>${t(lang, 'p2Normals', { l: '<kbd>Num1</kbd>', m: '<kbd>Num2</kbd>', h: '<kbd>Num3</kbd>' })}</div>
              <div>${t(lang, 'p2Skills', { u: '<kbd>Num4</kbd>', i: '<kbd>Num5</kbd>', o: '<kbd>Num6</kbd>' })}</div>
            </div>
          </div>

          <div class="row">${grpTabs}</div>
          <div class="skill-chip-row">${tabsHtml}</div>
          <div class="skill-list-grid">
            <div class="skill-item"><b>5U · ${cfTxt.projectileName}</b><br/>${t(lang, 'skill5uDesc')}</div>
            <div class="skill-item"><b>6U · ${cf.skills.skillForwardName}</b><br/>${cfTxt.skillForwardDesc}</div>
            <div class="skill-item"><b>2U · ${cf.skills.skillDownName}</b><br/>${cfTxt.skillDownDesc}</div>
            <div class="skill-item"><b>O (50 Rizz) · ${cf.skills.superLv1Name}</b><br/>${cfTxt.superLv1Desc}</div>
            <div class="skill-item"><b>O (100 Rizz) · ${cf.skills.ultName}</b><br/>${cfTxt.ultDesc}</div>
            <div class="skill-item" style="border-color:#ffe047"><b>${t(lang, 'sampleComboTitle', { name: cf.name })}</b><br/><span style="color:#7dd3fc;font-weight:900">${cf.skills.sampleCombo}</span><br/><span style="font-size:0.78rem;color:#cbd5e1">${t(lang, 'sampleComboTip')}</span></div>
          </div>
        </div>
      </div>
    `;
    root.querySelector('#btn-lang')?.addEventListener('click', () => { actions.click(); actions.toggleLang(); });
    root.querySelector('#btn-back')?.addEventListener('click', () => { actions.click(); actions.go(state.controlsReturnTo); });
    root.querySelectorAll<HTMLButtonElement>('[data-cg]').forEach((b) => {
      b.addEventListener('click', () => { actions.click(); actions.setCommandGroup(b.dataset.cg as FighterGroup | 'all'); });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-cf]').forEach((b) => {
      b.addEventListener('click', () => { actions.click(); actions.setCommandFighter(b.dataset.cf as FighterId); });
    });
    return;
  }

  if (screen === 'donate') {
    const isVn = state.donateTab === 'vn';
    root.innerHTML = `
      <div class="panel-screen donate-panel">
        <div class="panel-header">
          <h2>${t(lang, 'donateHeader')}</h2>
          <div class="row">
            <button class="comic-btn cyan small" id="btn-lang">${t(lang, 'langBtn')}</button>
            <button class="comic-btn dark small" id="btn-back">${t(lang, 'back')}</button>
          </div>
        </div>
        <div class="donate-tabs">
          <button class="comic-btn small ${isVn ? 'primary' : 'dark'}" id="tab-donate-vn">${t(lang, 'donateTabVn')}</button>
          <button class="comic-btn small ${!isVn ? 'primary' : 'dark'}" id="tab-donate-intl">${t(lang, 'donateTabIntl')}</button>
        </div>
        <div class="donate-body">
          ${
            isVn
              ? `
                <div class="donate-vn-grid">
                  <div class="donate-qr-frame">
                    <img src="${SUPPORT_CONFIG.vn.qrSrc}" alt="VietQR ${SUPPORT_CONFIG.vn.bankName} ${SUPPORT_CONFIG.vn.accountNo}" class="donate-qr-img" />
                  </div>
                  <div class="donate-info-col">
                    <p class="donate-desc">${t(lang, 'donateVnDesc')}</p>
                    <div class="donate-kv-list">
                      <div class="donate-kv"><span>${t(lang, 'donateBankLabel')}</span><b>${SUPPORT_CONFIG.vn.bankName}</b></div>
                      <div class="donate-kv"><span>${t(lang, 'donateAcctLabel')}</span><b class="donate-acct">${SUPPORT_CONFIG.vn.accountNo}</b></div>
                      <div class="donate-kv"><span>${t(lang, 'donateOwnerLabel')}</span><b>${SUPPORT_CONFIG.vn.accountName}</b></div>
                      <div class="donate-kv"><span>${t(lang, 'donateNoteLabel')}</span><b>${SUPPORT_CONFIG.vn.transferNote}</b></div>
                    </div>
                    <button class="comic-btn primary" id="btn-copy-stk">${t(lang, 'donateCopyStk')}</button>
                  </div>
                </div>
              `
              : `
                <div class="donate-intl-card">
                  <p class="donate-desc">${t(lang, 'donateIntlDesc')}</p>
                  <div class="donate-platform-pill">${SUPPORT_CONFIG.intl.platformName}</div>
                  <div class="row" style="justify-content:center;flex-wrap:wrap">
                    <a class="comic-btn primary donate-link-btn" href="${SUPPORT_CONFIG.intl.url}" target="_blank" rel="noopener noreferrer">${t(lang, 'donateOpenPaypal')}</a>
                    <button class="comic-btn dark" id="btn-copy-link">${t(lang, 'donateCopyLink')}</button>
                  </div>
                  ${
                    SUPPORT_CONFIG.intl.binancePayId
                      ? `
                        <div class="donate-binance-box">
                          <div class="donate-binance-meta">
                            <span>${t(lang, 'donateBinanceLabel')}</span>
                            <b class="donate-acct">${SUPPORT_CONFIG.intl.binancePayId}</b>
                          </div>
                          <button class="comic-btn small" id="btn-copy-binance">${t(lang, 'donateCopyBinance')}</button>
                        </div>
                      `
                      : ''
                  }
                </div>
              `
          }
        </div>
      </div>
    `;
    root.querySelector('#btn-lang')?.addEventListener('click', () => { actions.click(); actions.toggleLang(); });
    root.querySelector('#btn-back')?.addEventListener('click', () => { actions.click(); actions.go('title'); });
    root.querySelector('#tab-donate-vn')?.addEventListener('click', () => { actions.click(); actions.setDonateTab('vn'); });
    root.querySelector('#tab-donate-intl')?.addEventListener('click', () => { actions.click(); actions.setDonateTab('intl'); });
    root.querySelector('#btn-copy-stk')?.addEventListener('click', () => {
      actions.click();
      actions.copyDonateText(SUPPORT_CONFIG.vn.accountNo, t(lang, 'donateCopiedStk', { stk: SUPPORT_CONFIG.vn.accountNo }));
    });
    root.querySelector('#btn-copy-link')?.addEventListener('click', () => {
      actions.click();
      actions.copyDonateText(SUPPORT_CONFIG.intl.url, t(lang, 'donateCopiedLink'));
    });
    root.querySelector('#btn-copy-binance')?.addEventListener('click', () => {
      actions.click();
      actions.copyDonateText(
        SUPPORT_CONFIG.intl.binancePayId,
        t(lang, 'donateCopiedBinance', { id: SUPPORT_CONFIG.intl.binancePayId })
      );
    });
    return;
  }

  if (screen === 'paused') {
    root.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title">${t(lang, 'pauseTitle')}</h2>
        <button class="comic-btn primary" id="btn-resume">${t(lang, 'btnResume')}</button>
        <button class="comic-btn cyan" id="btn-skill-list">${t(lang, 'btnSkillList')}</button>
        <button class="comic-btn dark" id="btn-lang">${t(lang, 'langBtn')}</button>
        <button class="comic-btn" id="btn-rematch">${t(lang, 'btnRematch')}</button>
        <button class="comic-btn dark" id="btn-quit">${t(lang, 'btnQuit')}</button>
      </div>
    `;
    root.querySelector('#btn-resume')?.addEventListener('click', () => { actions.click(); actions.resumeMatch(); });
    root.querySelector('#btn-skill-list')?.addEventListener('click', () => { actions.click(); actions.openControls('paused'); });
    root.querySelector('#btn-lang')?.addEventListener('click', () => { actions.click(); actions.toggleLang(); });
    root.querySelector('#btn-rematch')?.addEventListener('click', () => { actions.click(); actions.rematch(); });
    root.querySelector('#btn-quit')?.addEventListener('click', () => { actions.click(); actions.quitToMenu(); });
    return;
  }

  if (screen === 'result' && state.result) {
    const r = state.result;
    root.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title" style="color:${r.won ? '#ffe047' : '#ff4d6d'}">${r.won ? t(lang, 'resultWin') : t(lang, 'resultKo')}</h2>
        <div style="font-weight:800;font-size:1.1rem">${t(lang, 'resultWinner', { name: r.winnerName })}</div>
        ${r.coinReward > 0 ? `<div class="coin-pill" style="margin:0 auto">🪙 +${r.coinReward} Meme Coins</div>` : ''}
        ${r.unlockedWeaponName ? `<div style="color:#4ade80;font-weight:900">${t(lang, 'unlockWeapon', { name: r.unlockedWeaponName })}</div>` : ''}
        ${r.unlockedFighterName ? `<div style="color:#22d3ee;font-weight:900">${t(lang, 'unlockFighter', { name: r.unlockedFighterName })}</div>` : ''}
        <div class="row" style="justify-content:center;margin-top:6px">
          ${r.nextStageId && r.won ? `<button class="comic-btn primary" id="btn-next">${t(lang, 'btnNextStage')}</button>` : ''}
          <button class="comic-btn cyan" id="btn-rematch">${t(lang, 'btnRematch')}</button>
          <button class="comic-btn dark" id="btn-quit">${t(lang, 'btnMenu')}</button>
        </div>
      </div>
    `;
    root.querySelector('#btn-next')?.addEventListener('click', () => {
      actions.click();
      const ch = CAMPAIGN_CHAPTERS[state.campaignChapter] ?? CAMPAIGN_CHAPTERS[0];
      const nextSt = ch.stages.find((s) => s.stageId === r.nextStageId) ?? ch.stages[0];
      actions.startCampaignFight(nextSt.key, nextSt.stageId, nextSt.bossId, state.hardMode, state.hardMode ? STAGES[nextSt.stageId].hardCoinReward : nextSt.coinReward, state.hardMode ? 'sigma' : nextSt.difficulty);
    });
    root.querySelector('#btn-rematch')?.addEventListener('click', () => { actions.click(); actions.rematch(); });
    root.querySelector('#btn-quit')?.addEventListener('click', () => { actions.click(); actions.quitToMenu(); });
  }
}

function itemCoin(item: { coinReward: number }, hard: boolean): number {
  return hard ? Math.round(item.coinReward * 1.6) : item.coinReward;
}
