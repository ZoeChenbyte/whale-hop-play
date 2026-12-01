import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HopLevels, HopActiveIds } from '../src/whale-original/levels.js';
import HopEngine from '../src/whale-original/engine.js';
import HopProgress from '../src/whale-original/progress.js';
import { HopWorlds, HopCreators } from '../src/whale-original/worlds.js';
import { originalResources, originalMedia } from '../src/whale-original/resources.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// 1. Verify Level 1 removal & 1-4 renumbering
assert.deepEqual(HopActiveIds, [1, 2, 3, 4], 'Active IDs must be strictly [1, 2, 3, 4]');
assert.equal(HopLevels.length, 4);
assert.equal(HopLevels[0].world, 'road');
assert.equal(HopLevels[1].world, 'candy');
assert.equal(HopLevels[2].world, 'city');
assert.equal(HopLevels[3].world, 'sky');
assert.ok(!('meadow' in HopWorlds), 'meadow must be removed from HopWorlds');
assert.ok(!('meadow' in HopCreators), 'meadow must be removed from HopCreators');
assert.ok(!('world-meadow.webp' in originalResources), 'world-meadow.webp must be removed');
assert.ok(!('meadow' in originalMedia.worlds.worlds), 'meadow must be removed from media');

// Verify no breakfast/meadow leftover files in assets or src
const baseAssets = fs.readdirSync(path.join(ROOT, 'assets/base'));
assert.ok(!baseAssets.some((f) => /meadow|breakfast|toast|egg|mixing|omelette|shrimp|board/i.test(f)));

// 2. Verify Progress v1 -> v2 automatic migration
function makeMemStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, v),
  };
}
const legacySave = {
  version: 1,
  unlocked: 4,
  selected: 3,
  mode: 'campaign',
  levels: {
    '1': { completed: true, bestScore: 999, bestHops: 8, bestStars: 0, bestPerfect: 0, attempts: 5 },
    '2': { completed: true, bestScore: 42, bestHops: 12, bestStars: 0, bestPerfect: 2, attempts: 3 },
    '3': { completed: true, bestScore: 88, bestHops: 15, bestStars: 4, bestPerfect: 3, attempts: 2 },
    '4': { completed: false, bestScore: 15, bestHops: 6, bestStars: 0, bestPerfect: 1, attempts: 1 },
    '5': { completed: false, bestScore: 0, bestHops: 0, bestStars: 0, bestPerfect: 0, attempts: 0 },
  },
};
const migrated = new HopProgress(makeMemStorage({ [HopProgress.KEY]: JSON.stringify(legacySave) }));
assert.equal(migrated.state.version, 2);
assert.equal(migrated.state.selected, 2, 'legacy selected 3 -> new 2');
assert.equal(migrated.state.unlocked, 3, 'completed 1 & 2 -> unlocked 3');
assert.equal(migrated.getLevel(1).bestScore, 42);
assert.equal(migrated.getLevel(2).bestStars, 4);
assert.equal(migrated.getLevel(3).bestScore, 15);
assert.equal(migrated.canPlay(3), true);
assert.equal(migrated.canPlay(4), false);

// Helper to step until ready or complete/over
function advanceUntilSettled(engine, maxSeconds = 6) {
  let t = 0;
  while (t < maxSeconds && !['ready', 'complete', 'over'].includes(engine.state)) {
    engine.update(0.02);
    t += 0.02;
  }
}

function landOnTarget(engine, { offset = 0 } = {}) {
  if (engine.state !== 'ready') advanceUntilSettled(engine);
  assert.equal(engine.state, 'ready', 'Engine should be ready before charge');
  const dist0 = Math.max(30, engine.targetDistance - engine.windDrift + offset);
  const estHold = Math.max(0.02, (dist0 - 30) / 300);
  // Wait until release+flight lands inside the open dock window (just as a real player times the gate)
  let guard = 0;
  while (engine.target.dock && !engine.dockWindow(estHold, estHold)?.releaseOpen && guard++ < 400) {
    engine.update(0.02);
  }
  const dist = Math.max(30, engine.targetDistance - engine.windDrift + offset);
  const holdSeconds = Math.max(0.02, (dist - 30) / 300);
  engine.beginCharge();
  let rem = holdSeconds;
  while (rem > 0) {
    const step = Math.min(0.02, rem);
    engine.update(step);
    rem -= step;
  }
  engine.releaseCharge(holdSeconds);
  advanceUntilSettled(engine);
}

// 3. Level 1 (Antarctic): surge-ride, milestone, polar-plunge
{
  const events = [];
  const eng = new HopEngine({ mode: 'campaign', levelId: 1, seed: 20261201 });
  eng.onEvent = (e) => events.push(e);
  for (let i = 0; i < 12; i++) {
    // Wait briefly (within safe ice timer) if target is surge so we catch surgeWindow
    if (eng.target.surge) {
      let g = 0;
      const maxWaitSteps = eng.departure.active
        ? Math.floor(Math.max(0, eng.departure.remaining - 0.7) / 0.02)
        : 80;
      while (!eng.target.surgeWindow && g++ < maxWaitSteps) eng.update(0.02);
    }
    landOnTarget(eng, { offset: 0 });
    while (eng.state === 'dashing' || eng.state === 'landing') eng.update(0.02);
    if (eng.state === 'complete') break;
  }
  assert.equal(eng.state, 'complete', 'Level 1 should complete');
  assert.ok(events.some((e) => e.type === 'milestone' && e.kind === 'penguin-trail'), 'penguin milestone');
  assert.ok(!events.some((e) => e.kind === 'humpback-breach'), 'humpback breach milestone must be removed');
  assert.ok(events.some((e) => e.type === 'complete' && e.finale === 'polar-plunge'), 'polar plunge finale');
}

// 3b. Level 1 Antarctic gameplay-coupled escort & giant wave surge (hops 9-11)
{
  const events = [];
  const eng = new HopEngine({ mode: 'campaign', levelId: 1, seed: 20261201 });
  eng.onEvent = (e) => events.push(e);
  for (let i = 0; i < 4; i++) landOnTarget(eng, { offset: 0 });
  assert.equal(eng.current.id, 4);
  assert.equal(eng.antarcticState.escortHops, 3, 'Hop 4 must grant 3 escort hops');

  // Slight rim miss within +16px escort widened margin without using spring ability
  landOnTarget(eng, { offset: eng.target.r + 10 });
  assert.equal(eng.current.id, 5, 'Escort +16px margin should catch edge landing');
  assert.equal(eng.power.ability.uses, 2, 'Escort edge save must not spend spring uses');
  assert.equal(eng.antarcticState.escortHops, 2);

  // Larger miss (> +16px) triggers 1-time penguin rescue
  landOnTarget(eng, { offset: eng.target.r + 26 });
  assert.equal(eng.current.id, 6, 'Penguin escort rescue must catch miss once');
  assert.equal(eng.antarcticState.escortRescueUsed, true);
  assert.ok(events.some((e) => e.type === 'penguin-rescue'), 'penguin-rescue must emit');

  landOnTarget(eng, { offset: 0 }); // hop 7 (escort ends -> 0)
  assert.equal(eng.antarcticState.escortHops, 0);
  landOnTarget(eng, { offset: 0 }); // hop 8 opens wave surge runway
  assert.equal(eng.current.id, 8);
  assert.equal(eng.antarcticState.waveSurgeActive, true, 'Hop 8 activates waveSurgeActive for hops 9-11');

  assert.equal(eng.target.whaleSurge, true, 'Platform 9 must be in big-wave swell state');
  let g = 0;
  while (
    !(
      eng._platformAt(eng.target, eng.time + 0.98).surgeWindow &&
      eng._platformAt(eng.target, eng.time + 1.12).surgeWindow
    ) &&
    g++ < 150
  ) {
    eng.update(0.02);
  }
  const expectedIce = eng.level.iceSeconds[eng.target.iceType] + 1.5;
  landOnTarget(eng, { offset: 0 });
  const surgeEvt = events.filter((e) => e.type === 'surge-ride' && e.whaleSurge).at(-1);
  assert.ok(surgeEvt && surgeEvt.bonus === 5 && surgeEvt.iceBonus === 1.5, 'Wave surge ride must award +5 bonus');
  assert.equal(surgeEvt.platform.departureSeconds, expectedIce, 'Wave surge ride must extend thin-ice timer by +1.5s');
}

// 4. Level 2 (Dunhuang Relay): blueprint-collect & relay-handoff
{
  const events = [];
  const eng = new HopEngine({ mode: 'campaign', levelId: 2, seed: 20261201 });
  eng.onEvent = (e) => events.push(e);
  for (let i = 0; i < 16; i++) {
    const starOff = eng.target.collectible === 'star' ? eng.target.starOffset || 0 : 0;
    landOnTarget(eng, { offset: starOff });
    while (eng.state === 'dashing' || eng.state === 'landing') eng.update(0.02);
    if (eng.state === 'complete') break;
  }
  assert.equal(eng.state, 'complete', 'Level 2 should complete');
  const collected = events.filter((e) => e.type === 'blueprint-collect');
  assert.equal(collected.length, 4, 'Must collect all 4 Dunhuang blueprint parts');
  assert.ok(events.some((e) => e.type === 'complete' && e.finale === 'relay-handoff'), 'relay handoff finale');
}

// 5. Level 3 (File Zero): gate-sealed, freeze ability, spore-clear, archive-sealed
{
  const events = [];
  const eng = new HopEngine({ mode: 'campaign', levelId: 3, seed: 20261201 });
  eng.onEvent = (e) => events.push(e);
  for (let i = 0; i < 18; i++) {
    if (eng.target.dock && eng.power.ability.uses > 0) {
      let g = 0;
      while (!eng.target.dockOpen && g++ < 300) eng.update(0.02);
      eng.useAbility();
    }
    landOnTarget(eng, { offset: 0 });
    while (eng.state === 'dashing' || eng.state === 'landing') eng.update(0.02);
    if (eng.state === 'complete') break;
  }
  assert.equal(eng.state, 'complete', 'Level 3 should complete');
  assert.ok(events.some((e) => e.type === 'gate-sealed'), 'gate-sealed must fire');
  assert.ok(events.some((e) => e.type === 'spore-clear'), 'spore-clear must fire');
  assert.ok(events.some((e) => e.type === 'complete' && e.finale === 'archive-sealed'), 'archive-sealed finale');
}

// 6. Level 4 (Handmade Flight Lab): hoverboardDash, flightStage, meteor-dive
{
  const events = [];
  const eng = new HopEngine({ mode: 'campaign', levelId: 4, seed: 20261201 });
  eng.onEvent = (e) => events.push(e);
  assert.equal(eng.labTelemetry.flightStage, 'workshop');
  assert.equal(eng.useAbility(), true, 'AI重心纠偏导航 should activate');
  for (let i = 0; i < 24; i++) {
    landOnTarget(eng, { offset: 0 });
    while (eng.state === 'dashing' || eng.state === 'landing') eng.update(0.02);
    if (eng.state === 'complete') break;
  }
  assert.equal(eng.state, 'complete', 'Level 4 should complete');
  assert.equal(eng.labTelemetry.flightStage, 'meteor-5000m');
  assert.ok(events.some((e) => e.type === 'dash-start' && e.hoverboardDash === true), 'hoverboardDash must fire');
  assert.ok(events.some((e) => e.type === 'complete' && e.finale === 'meteor-dive'), 'meteor-dive finale');
}

console.log('ALL_REGRESSION_TESTS_PASSED');
