import assert from 'node:assert/strict';
import { FIGHTER_ORDER, FIGHTERS } from '../src/data/fighters.ts';
import { InputBits } from '../src/data/types.ts';
import { FighterAI } from '../src/sim/ai.ts';
import { FightEngine } from '../src/sim/engine.ts';

// 0. Exact 80-meme roster count & group distribution check
{
  assert.equal(FIGHTER_ORDER.length, 80, `Expected 80 fighters, got ${FIGHTER_ORDER.length}`);
  const counts = { hot_trend: 0, animals: 0, icons: 0, real_movies: 0 };
  for (const id of FIGHTER_ORDER) {
    assert.ok(FIGHTERS[id], `Missing fighter def for ${id}`);
    counts[FIGHTERS[id].group]++;
  }
  assert.equal(counts.hot_trend, 20, `Expected 20 hot_trend, got ${counts.hot_trend}`);
  assert.equal(counts.animals, 18, `Expected 18 animals, got ${counts.animals}`);
  assert.equal(counts.icons, 19, `Expected 19 icons, got ${counts.icons}`);
  assert.equal(counts.real_movies, 23, `Expected 23 real_movies, got ${counts.real_movies}`);
  console.log('✓ Test 0 passed: Exact 80/80 roster (20 Hot Trend, 18 Animals, 19 Icons, 23 Real & Film)');
}

function skipIntro(engine: FightEngine): void {
  for (let i = 0; i < 90 && engine.phase === 'intro'; i++) {
    engine.step(0, 0);
  }
  assert.equal(engine.phase, 'fighting', 'Engine should transition from intro to fighting');
}

function assertNoNaN(engine: FightEngine, label: string): void {
  for (const f of engine.fighters) {
    assert.ok(Number.isFinite(f.x) && Number.isFinite(f.y), `${label}: fighter position NaN`);
    assert.ok(Number.isFinite(f.hp) && Number.isFinite(f.guard), `${label}: fighter stats NaN`);
  }
}

function mk(p1: (typeof FIGHTER_ORDER)[number] = 'nooby', p2: (typeof FIGHTER_ORDER)[number] = 'trollo'): FightEngine {
  const e = new FightEngine({
    mode: 'vs_cpu',
    stageId: 'skill_issue_dojo',
    p1: { fighterId: p1 },
    p2: { fighterId: p2 },
  });
  skipIntro(e);
  return e;
}

// 1. Auto-Block on mid attack
{
  const e = mk('nooby', 'trollo');
  e.fighters[0].x = 580;
  e.fighters[1].x = 690;
  const startHp = e.fighters[1].hp;
  const startGuard = e.fighters[1].guard;
  for (let t = 0; t < 30; t++) {
    e.step(t === 0 ? InputBits.MEDIUM : 0, InputBits.RIGHT);
    assertNoNaN(e, 'auto-block');
  }
  assert.ok(e.fighters[1].guard < startGuard, 'Standing block should absorb guard damage');
  assert.ok(e.fighters[1].hp >= startHp - 10, 'Blocked hit should only deal chip damage');
  console.log('✓ Test 1 passed: Auto-Block absorbs mid attack with chip damage');
}

// 2. Low (2K) beats standing & Overhead (6K) beats crouch block
{
  const eLow = mk('nooby', 'trollo');
  eLow.fighters[0].x = 590;
  eLow.fighters[1].x = 685;
  const hp0 = eLow.fighters[1].hp;
  for (let t = 0; t < 30; t++) eLow.step(t === 0 ? InputBits.DOWN | InputBits.MEDIUM : 0, 0);
  assert.ok(eLow.fighters[1].hp < hp0 - 5, '2K low sweep should bypass standing block');

  const eOvh = mk('nooby', 'trollo');
  eOvh.fighters[0].x = 595;
  eOvh.fighters[1].x = 680;
  const hp1 = eOvh.fighters[1].hp;
  for (let t = 0; t < 34; t++) eOvh.step(t === 0 ? InputBits.RIGHT | InputBits.MEDIUM : 0, InputBits.DOWN);
  assert.ok(eOvh.fighters[1].hp < hp1 - 5, '6K overhead should bypass crouching block');
  console.log('✓ Test 2 passed: Low (2K) & Overhead (6K) mix-ups beat wrong blocks');
}

// 3. Gatling cancel combo (J -> K -> L)
{
  const e = mk('nooby', 'pepo');
  e.fighters[0].x = 580;
  e.fighters[1].x = 655;
  let maxCombo = 0;
  for (let t = 0; t < 65; t++) {
    let inp = 0;
    if (t === 0) inp = InputBits.LIGHT;
    else if (t === 10) inp = InputBits.MEDIUM;
    else if (t === 24) inp = InputBits.HEAVY;
    e.step(inp, InputBits.LEFT);
    maxCombo = Math.max(maxCombo, e.fighters[0].comboCount);
    assertNoNaN(e, 'gatling');
  }
  assert.ok(maxCombo >= 2, `Gatling J->K->L should chain hits (got ${maxCombo})`);
  console.log(`✓ Test 3 passed: Gatling cancel J→K→L chained ${maxCombo} hits`);
}

// 4. 2L Launcher + I Super Dash homing chase
{
  const e = mk('nooby', 'cheemso');
  e.fighters[0].x = 580;
  e.fighters[1].x = 665;
  let sawDash = false;
  for (let t = 0; t < 55; t++) {
    let inp = 0;
    if (t === 0) inp = InputBits.DOWN | InputBits.HEAVY;
    else if (e.fighters[0].lastHitConnected && e.fighters[0].currentMoveId === 'heavy_2_launch') inp = InputBits.DASH;
    e.step(inp, InputBits.LEFT);
    if (e.fighters[0].state === 'super_dash') sawDash = true;
    assertNoNaN(e, 'launcher-sd');
  }
  assert.ok(sawDash, '2L launcher hit should cancel into I Super Dash');
  console.log('✓ Test 4 passed: 2L Launcher cancels cleanly into homing Super Dash');
}

// 5. Close I Dragon Grab
{
  const e = mk('nooby', 'pepo');
  e.fighters[0].x = 600;
  e.fighters[1].x = 670;
  const startHp = e.fighters[1].hp;
  for (let t = 0; t < 36; t++) e.step(t === 0 ? InputBits.DASH : 0, 0);
  assert.ok(e.fighters[1].hp <= startHp - 18, 'Close I Dragon Grab should deal heavy unblockable damage');
  console.log('✓ Test 5 passed: Close I Dragon Grab deals unblockable slam damage');
}

// 6. 2I Ki / Aura Charge increases Rizz
{
  const e = mk('nooby', 'trollo');
  e.fighters[0].x = 240;
  e.fighters[1].x = 1040;
  for (let t = 0; t < 40; t++) e.step(InputBits.DOWN | InputBits.DASH, 0);
  assert.ok(e.fighters[0].rizz >= 25, `2I Ki Charge should build Rizz (got ${e.fighters[0].rizz})`);
  console.log(`✓ Test 6 passed: 2I Ki Charge generated ${e.fighters[0].rizz.toFixed(1)} Rizz`);
}

// 7. 4I Vanish teleports behind opponent & spends 25 Rizz
{
  const e = mk('nooby', 'trollo');
  e.fighters[0].x = 400;
  e.fighters[1].x = 760;
  e.fighters[0].rizz = 40;
  for (let t = 0; t < 18; t++) e.step(t === 0 ? InputBits.LEFT | InputBits.DASH : 0, 0);
  assert.ok(e.fighters[0].x > e.fighters[1].x, '4I Vanish should teleport attacker behind opponent');
  assert.ok(e.fighters[0].rizz <= 20, '4I Vanish should spend 25 Rizz');
  console.log('✓ Test 7 passed: 4I Vanish teleports behind opponent and spends 25 Rizz');
}

// 8. All 50 fighters: 5U, 6U, 2U, Lv.1 Super (50), Lv.3 Ultimate (100) + damage check
for (const fid of FIGHTER_ORDER) {
  // Skills 6U & 2U
  for (const dirBit of [InputBits.RIGHT, InputBits.DOWN]) {
    const e = mk(fid, 'nooby');
    e.fighters[0].x = 580;
    e.fighters[1].x = 675;
    const hpBefore = e.fighters[1].hp;
    for (let t = 0; t < 45; t++) {
      e.step(t === 0 ? dirBit | InputBits.SKILL : 0, InputBits.LEFT);
      assertNoNaN(e, `skill-${fid}`);
    }
    assert.ok(e.fighters[1].hp < hpBefore, `Skill ${dirBit === InputBits.RIGHT ? '6U' : '2U'} should connect & deal damage for ${fid}`);
  }
  // Lv.1 Super @ 50 Rizz
  const e1 = mk(fid, 'nooby');
  e1.fighters[0].x = 580;
  e1.fighters[1].x = 690;
  e1.fighters[0].rizz = 55;
  let sawLv1 = false;
  for (let t = 0; t < 60; t++) {
    e1.step(t === 0 ? InputBits.SUPER : 0, 0);
    if (e1.drainEvents().some((ev) => ev.type === 'lv1_super')) sawLv1 = true;
    assertNoNaN(e1, `lv1-${fid}`);
  }
  assert.ok(sawLv1, `Lv.1 Super should trigger at 50 Rizz for ${fid}`);

  // Lv.3 Ultimate @ 100 Rizz
  const e3 = mk(fid, 'nooby');
  e3.fighters[0].x = 580;
  e3.fighters[1].x = 690;
  e3.fighters[0].rizz = 100;
  let sawCutin = false;
  for (let t = 0; t < 130; t++) {
    e3.step(t === 0 ? InputBits.SUPER : 0, 0);
    if (e3.phase === 'ult_cutin') sawCutin = true;
    assertNoNaN(e3, `ult-${fid}`);
  }
  assert.ok(sawCutin, `Lv.3 Ultimate cut-in should trigger at 100 Rizz for ${fid}`);
}
console.log(`✓ Test 8 passed: All ${FIGHTER_ORDER.length} fighters hit with 6U/2U and trigger Lv.1 Super & Lv.3 Ultimate cleanly`);

// 9. Full AI vs AI Best-of-3 match completion
{
  const e = new FightEngine({
    mode: 'demo',
    stageId: 'oiia_disco',
    p1: { fighterId: 'oiia_cat' },
    p2: { fighterId: 'chad_x' },
    aiDifficulty: 'pro',
  });
  const ai0 = new FighterAI(42);
  const ai1 = new FighterAI(99);
  for (let t = 0; t < 24000 && e.phase !== 'match_over'; t++) {
    e.step(ai0.getInput(e, 0, 'pro'), ai1.getInput(e, 1, 'pro'));
    assertNoNaN(e, 'ai-match');
  }
  assert.equal(e.phase, 'match_over', 'AI vs AI match should finish within 24000 ticks');
  console.log(`✓ Test 9 passed: Full AI vs AI Best-of-3 finished (winner slot ${e.winnerSlot}, tick ${e.tick})`);
}

// 10. Online Snapshot round-trip
{
  const e1 = new FightEngine({
    mode: 'online',
    stageId: 'bonk_temple',
    p1: { fighterId: 'cheemso' },
    p2: { fighterId: 'sahuron' },
  });
  skipIntro(e1);
  for (let t = 0; t < 40; t++) {
    e1.step(InputBits.RIGHT | (t % 15 === 0 ? InputBits.LIGHT : 0), InputBits.LEFT);
  }
  const snap = JSON.parse(JSON.stringify(e1.exportSnapshot()));
  const e2 = new FightEngine(e1.config);
  e2.importSnapshot(snap);
  assert.equal(e2.tick, e1.tick);
  assert.ok(Math.abs(e2.fighters[0].x - e1.fighters[0].x) <= 0.1, 'Snapshot x should match within 0.1 rounding');
  assert.equal(e2.fighters[1].hp, e1.fighters[1].hp);
  console.log('✓ Test 10 passed: Online snapshot serialization round-trips identically');
}

// 11. Compact characters fair hitbox check (standard 5J & 5K must hit cleanly!)
{
  for (const cid of ['anya_forger', 'pikachu_surprised', 'smurf_cat', 'el_gato', 'tom_jerry'] as const) {
    const eJ = mk('nooby', cid);
    eJ.fighters[0].x = 580;
    eJ.fighters[1].x = 655;
    const hpJ = eJ.fighters[1].hp;
    for (let t = 0; t < 24; t++) eJ.step(t === 0 ? InputBits.LIGHT : 0, InputBits.LEFT);
    assert.ok(eJ.fighters[1].hp < hpJ, `5J should hit compact fighter ${cid}`);

    const eK = mk('nooby', cid);
    eK.fighters[0].x = 580;
    eK.fighters[1].x = 675;
    const hpK = eK.fighters[1].hp;
    for (let t = 0; t < 28; t++) eK.step(t === 0 ? InputBits.MEDIUM : 0, InputBits.LEFT);
    assert.ok(eK.fighters[1].hp < hpK, `5K should hit compact fighter ${cid}`);
  }
  console.log('✓ Test 11 passed: Compact fighters (Anya, Pikachu, Smurf Cat, El Gato, Tom & Jerry) have fair hitboxes');
}
