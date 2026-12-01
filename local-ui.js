import { HopLevels } from './src/whale-original/levels.js';
import HopEngine from './src/whale-original/engine.js';
import HopProgress from './src/whale-original/progress.js';
import { HopWorlds, HopCreators } from './src/whale-original/worlds.js';
import { originalResources } from './src/whale-original/resources.js';
import { createLocalOriginalGame } from './local-host.js';

const CARD_TRIAL_HOPS = 5;
const params = new URLSearchParams(location.search);
let mode = params.get('mode') === 'card' ? 'card' : 'landing';
let currentLevelId = Math.min(4, Math.max(1, Number(params.get('levelId')) || 1));

const progress = new HopProgress(window.localStorage, 4);
const shell = document.getElementById('phone-shell');
const stageBox = document.getElementById('stage-box');
const gameCanvas = document.getElementById('whale-game-canvas');
const overlayCanvas = document.getElementById('whale-overlay-canvas');

const el = (id) => document.getElementById(id);
const loadingScreen = el('loading-screen');
const cardEndScreen = el('card-end-screen');
const resultScreen = el('result-screen');
const mapScreen = el('map-screen');

let engine = null;
let game = null;
let lastFrame = 0;
let inputAt = 0;
let downPt = null;
let cardTrialEnded = false;
let feedbackTimer = null;
let chargeTrailTimer = null;
let lastUiScore = -1;
let lastUiCombo = 0;

const ABILITY_ICONS = {
  road: '⚡',
  city: '❄',
  sky: '◎',
};

const WORLD_COORDS = {
  road: '✳ LAT -64.8° // ANT-01',
  candy: '✳ CAVE 428 // DUNHUANG',
  city: '✳ SECTOR-00 // FILE ZERO',
  sky: '✳ ALT 5000M // LAB-04',
};

const MIN_LOADING_MS = 550;
const loadingState = {
  active: false,
  ready: false,
  startedAt: 0,
  targetPct: 0,
  displayPct: 0,
  raf: 0,
  previewFreeze: false,
  hideTimer: 0,
  fadeTimer: 0,
};

function renderLoadingPct(pct) {
  const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
  const runnerLeft = 4 + (clamped / 100) * 83;
  el('loading-bar-fill').style.width = `${clamped}%`;
  el('loading-runner').style.left = `${runnerLeft.toFixed(2)}%`;
  el('loading-sub').textContent = `${Math.round(clamped)}%`;
  el('loading-finish').classList.toggle('arrived', clamped >= 99);
}

function stopLoadingTimers() {
  if (loadingState.raf) cancelAnimationFrame(loadingState.raf);
  clearTimeout(loadingState.hideTimer);
  clearTimeout(loadingState.fadeTimer);
  loadingState.raf = 0;
  loadingState.hideTimer = 0;
  loadingState.fadeTimer = 0;
}

function tickLoading(now) {
  if (!loadingState.active || loadingState.previewFreeze) return;
  const elapsed = Math.max(0, now - loadingState.startedAt);
  const timeGatePct = loadingState.ready
    ? Math.min(100, (elapsed / MIN_LOADING_MS) * 100)
    : Math.min(92, Math.max(loadingState.targetPct, (elapsed / 900) * 68));
  const goalPct = loadingState.ready ? Math.min(100, timeGatePct) : Math.min(92, Math.max(loadingState.targetPct, timeGatePct));
  loadingState.displayPct += (goalPct - loadingState.displayPct) * 0.24;
  if (goalPct - loadingState.displayPct < 0.6) loadingState.displayPct = goalPct;
  renderLoadingPct(loadingState.displayPct);

  if (loadingState.ready && elapsed >= MIN_LOADING_MS && loadingState.displayPct >= 99.5) {
    renderLoadingPct(100);
    loadingState.active = false;
    loadingState.hideTimer = setTimeout(() => {
      loadingScreen.classList.add('fade-out');
      loadingState.fadeTimer = setTimeout(() => {
        loadingScreen.hidden = true;
        loadingScreen.classList.remove('fade-out');
      }, 220);
    }, 140);
    return;
  }
  loadingState.raf = requestAnimationFrame(tickLoading);
}

function beginLoading(lvl) {
  stopLoadingTimers();
  loadingState.active = true;
  loadingState.ready = false;
  loadingState.previewFreeze = false;
  loadingState.startedAt = performance.now();
  loadingState.targetPct = 15;
  loadingState.displayPct = 0;
  el('loading-title').textContent = `第 ${lvl.id} 站 · ${lvl.name}`;
  loadingScreen.classList.remove('fade-out');
  loadingScreen.hidden = false;
  renderLoadingPct(0);
  loadingState.raf = requestAnimationFrame(tickLoading);
}

function triggerPop(node) {
  node.classList.remove('pop');
  void node.offsetWidth;
  node.classList.add('pop');
}

function showFeedback(text) {
  const box = el('hud-feedback');
  box.textContent = text;
  box.hidden = false;
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    box.hidden = true;
  }, 1600);
}

function syncToolbar() {
  document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  document.querySelectorAll('[data-level]').forEach((b) => b.classList.toggle('active', Number(b.dataset.level) === currentLevelId));
}

function syncUI() {
  if (!engine) return;
  const lvl = engine.level;
  const worldMeta = HopWorlds[lvl.world] || {};
  const isCard = mode === 'card';
  const isCharging = engine.state === 'charging';
  shell.classList.toggle('card-mode', isCard);
  shell.dataset.world = lvl.world;
  el('card-host-header').hidden = !isCard;
  el('card-host-footer').hidden = !isCard;
  el('hud-top').hidden = isCard;
  el('card-head').hidden = !isCard;

  const pct = Math.round(Math.max(0, Math.min(1, isCharging ? engine.charge : 0)) * 100);
  el('charge-panel').dataset.charging = isCharging ? 'true' : 'false';
  el('charge-fill').style.width = `${pct}%`;
  el('charge-pct').textContent = `${pct}%`;
  if (pct > 0) {
    clearTimeout(chargeTrailTimer);
    chargeTrailTimer = null;
    el('charge-trail').style.width = `${pct}%`;
  } else if (el('charge-trail').style.width !== '0%' && !chargeTrailTimer) {
    chargeTrailTimer = setTimeout(() => {
      el('charge-trail').style.width = '0%';
      chargeTrailTimer = null;
    }, 380);
  }

  if (isCard) {
    el('card-world-name').textContent = lvl.name;
    el('card-score').textContent = `${engine.score} 分`;
    el('card-hops').textContent = `${engine.hops} / ${CARD_TRIAL_HOPS} 跳`;
    el('card-perfect').textContent = `${engine.perfectHops} 完美`;
    const pips = el('card-pips').children;
    for (let i = 0; i < pips.length; i++) {
      const pip = pips[i];
      const hopNum = Number(pip.dataset.hop);
      pip.classList.toggle('done', hopNum <= engine.hops);
      pip.classList.toggle('current', !cardTrialEnded && hopNum === engine.hops + 1);
    }
    el('charge-msg').textContent =
      isCharging ? '蓄力充能中…' : cardTrialEnded ? '试玩已完成' : '按住试玩，松手起跳';
    return;
  }

  el('hud-eyebrow').textContent = WORLD_COORDS[lvl.world] || worldMeta.eyebrow || `✳ STAGE 0${lvl.id}`;
  el('hud-level-badge').textContent = `第 ${lvl.id} 站 · ${lvl.name}`;
  if (engine.score !== lastUiScore) {
    el('hud-score').textContent = `${engine.score} 分`;
    if (lastUiScore >= 0 && engine.score > lastUiScore) triggerPop(el('hud-score'));
    lastUiScore = engine.score;
  }
  const comboEl = el('combo-badge');
  if (engine.combo >= 2) {
    comboEl.hidden = false;
    comboEl.textContent = `×${engine.combo} COMBO`;
    if (engine.combo !== lastUiCombo) triggerPop(comboEl);
  } else {
    comboEl.hidden = true;
  }
  lastUiCombo = engine.combo;

  let goalText = `${engine.hops}/${lvl.goal.hops} 跳`;
  if (lvl.goal.stars) goalText += ` · ${engine.stars}/${lvl.goal.stars} 构件`;
  if (lvl.goal.perfect) goalText += ` · ${engine.manualPerfectHops}/${lvl.goal.perfect} 中心`;
  el('hud-goal').textContent = goalText;
  const goalPct = Math.min(100, Math.round((engine.hops / Math.max(1, lvl.goal.hops)) * 100));
  el('goal-bar-fill').style.width = `${goalPct}%`;
  el('goal-bar-ghost').style.width = `${goalPct}%`;

  let statusText = '准备起跳';
  if (engine.departure.active) {
    statusText = `${engine.current.iceType === 'thin' ? '薄冰' : '厚冰'} ${engine.departure.remaining.toFixed(1)}s`;
  } else if (engine.target.dock) {
    statusText = engine.target.dockOpen ? '无框之门·封控绿灯' : '无框之门·异界撕裂';
  } else if (lvl.world === 'sky') {
    const d = engine.windDrift;
    statusText = d === 0 ? '工棚无风校准' : d > 0 ? `顺风 +${d}` : `逆风 ${d}`;
  } else if (lvl.world === 'candy') {
    statusText = `建塔 ${engine.hops}/${lvl.goal.hops}`;
  }
  const isUrgent = (engine.departure.active && engine.departure.remaining <= 1.5)
    || (Boolean(engine.target.dock) && !engine.target.dockOpen);
  el('goal-wrap').dataset.urgent = isUrgent ? 'true' : 'false';
  el('hud-status').dataset.urgent = isUrgent ? 'true' : 'false';
  el('hud-status').textContent = statusText;

  const ability = engine.power.ability;
  const abBtn = el('btn-ability');
  if (!ability.passive) {
    abBtn.hidden = false;
    el('ability-icon').textContent = ABILITY_ICONS[lvl.world] || '⚡';
    el('ability-name').textContent = ability.name;
    el('ability-uses').textContent = `×${ability.uses}`;
    abBtn.dataset.active = ability.active ? 'true' : 'false';
    abBtn.disabled = ability.uses <= 0 || ability.active;
  } else {
    abBtn.hidden = true;
  }
  el('charge-msg').textContent =
    isCharging ? '松手起跳！瞄准目标中心' : '按住画面或空格蓄力';
}

function renderResult(kind) {
  const lvl = engine.level;
  const creator = HopCreators[lvl.world];
  el('result-badge').textContent = kind === 'complete'
    ? `✳ MISSION COMPLETE // STAGE 0${lvl.id}`
    : `✳ SIGNAL LOST // STAGE 0${lvl.id}`;
  el('result-title').textContent = `第 ${lvl.id} 站 · ${lvl.name}`;
  el('result-stats').textContent = `得分 ${engine.score} · ${engine.hops} 跳 · 完美 ${engine.perfectHops}`;

  const cover = originalResources[`world-${lvl.world}.webp`];
  const avatar = originalResources[`creator-${lvl.world}-avatar.webp`];
  el('creator-card').innerHTML = `
    <img class="creator-cover" src="${cover}" alt="${creator.author}" />
    <div class="creator-info">
      <div class="creator-label">${creator.label}</div>
      <div class="creator-name">@${creator.author}</div>
      <div class="creator-video">${creator.title}</div>
    </div>
    <img src="${avatar}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;flex:none" alt="" />
  `;
  el('btn-result-next').hidden = kind !== 'complete' || lvl.id >= 4;
  resultScreen.hidden = false;
}

function renderMap() {
  const grid = el('map-grid');
  grid.innerHTML = HopLevels.map((lvl) => {
    const w = HopWorlds[lvl.world];
    const cover = originalResources[`world-${lvl.world}.webp`];
    const lvProg = progress.getLevel(lvl.id);
    const active = lvl.id === currentLevelId;
    return `
      <div class="map-card ${active ? 'current' : ''}" data-pick-level="${lvl.id}">
        <img class="map-thumb" src="${cover}" alt="${lvl.name}" />
        <div class="map-body">
          <div class="map-name">
            <span>第 ${lvl.id} 站 · ${lvl.name}</span>
            ${lvProg.completed ? `<span class="map-clear-tag">已通关 · ${lvProg.bestScore}分</span>` : ''}
          </div>
          <div class="map-meta">${w.difficulty} · ${w.ability}</div>
          <div class="map-desc">${lvl.description}</div>
        </div>
      </div>
    `;
  }).join('');
  grid.querySelectorAll('[data-pick-level]').forEach((card) => {
    card.addEventListener('click', () => {
      mapScreen.hidden = true;
      startLevel(Number(card.dataset.pickLevel));
    });
  });
}

function startLevel(id) {
  currentLevelId = Math.min(4, Math.max(1, id));
  cardTrialEnded = false;
  lastUiScore = -1;
  lastUiCombo = 0;
  clearTimeout(chargeTrailTimer);
  chargeTrailTimer = null;
  el('charge-trail').style.width = '0%';
  shell.classList.remove('cinematic-finale');
  const nextLvl = HopLevels.find((l) => l.id === currentLevelId);
  cardEndScreen.hidden = true;
  resultScreen.hidden = true;
  beginLoading(nextLvl);

  engine = new HopEngine({ mode: 'campaign', levelId: currentLevelId, seed: 20261201 });
  engine.onEvent = (e) => {
    game?.event(e);
    if (e.type === 'surge-ride') showFeedback(`德雷克乘浪 +${e.bonus}`);
    if (e.type === 'milestone') {
      showFeedback(e.kind === 'penguin-trail' ? '企鹅列队护航！' : e.kind === 'wave-surge' ? '巨浪乘风区开启！' : '抵达「一朵浪」终点！');
    }
    if (e.type === 'blueprint-collect') showFeedback(`敦煌构件就位：${e.name}`);
    if (e.type === 'gate-sealed') showFeedback('无框之门已闭门收容');
    if (e.type === 'spore-overdose') showFeedback('异界孢子溢散，快跳走！');
    if (e.type === 'dash-start' && e.hoverboardDash) showFeedback('10电机电动飞行滑板启动！');
    if (e.type === 'over' && mode !== 'card') renderResult('over');
    if (e.type === 'complete' && mode !== 'card') {
      shell.classList.add('cinematic-finale');
      progress.record(currentLevelId, {
        score: engine.score,
        hops: engine.hops,
        stars: engine.stars,
        perfectHops: engine.manualPerfectHops,
        complete: true,
      });
      setTimeout(() => {
        if (engine.state === 'complete') renderResult('complete');
      }, 1500);
    }
    if (mode === 'card' && ((e.type === 'land' && engine.hops >= CARD_TRIAL_HOPS) || e.type === 'over' || e.type === 'complete')) {
      cardTrialEnded = true;
      const isOver = e.type === 'over';
      el('card-end-kicker').textContent = isOver ? '✳ FEED PREVIEW // TRY AGAIN' : '✳ FEED PREVIEW // 5 HOPS COMPLETE';
      el('card-end-title').textContent = isOver ? '差一点就站稳了！' : '试玩意犹未尽？';
      el('card-end-stats').textContent = isOver
        ? `本次 ${engine.score} 分 · ${engine.hops} 跳 · 完美 ${engine.perfectHops}`
        : `已完成 ${engine.hops} 跳 · ${engine.score} 分 · 完美 ${engine.perfectHops}`;
      el('card-end-cta').textContent = isOver ? '可再试一次，或展开完整挑战' : '展开继续四站冒险';
      cardEndScreen.hidden = false;
    }
    syncUI();
  };

  if (!game) {
    game = createLocalOriginalGame(gameCanvas, overlayCanvas, {
      onReady: () => {
        loadingState.ready = true;
        loadingState.targetPct = 100;
        layoutGame();
      },
      onFailure: (err) => {
        console.error(err);
        stopLoadingTimers();
        loadingState.active = false;
        el('loading-sub').textContent = 'ERR';
        el('loading-title').textContent = '渲染初始化失败：' + (err?.message || err);
      },
      onProgress: (p) => {
        loadingState.targetPct = Math.max(loadingState.targetPct, Math.min(100, Number(p) || 0));
      },
      towerAnchor: () => ({ x: 40, y: 120 }),
    });
  }
  game.reset(engine);
  if (game.ready) {
    loadingState.ready = true;
    loadingState.targetPct = 100;
  }
  game.quality(2);
  game.resume(frame);
  syncToolbar();
  syncUI();
}

function layoutGame() {
  if (!game) return;
  const r = stageBox.getBoundingClientRect();
  const hudTop = mode === 'card' ? 84 : 114;
  const controlsTop = r.height - 92;
  game.layout(r.width, r.height, hudTop, controlsTop);
}

function frame(now) {
  if (!engine || !game) return;
  const dt = lastFrame ? Math.min(0.12, Math.max(0, (now - lastFrame) / 1000)) : 0;
  lastFrame = now;
  const elapsed = game.ready && !(mode === 'card' && cardTrialEnded) ? dt : 0;
  game.advance(elapsed);
  if (elapsed) {
    let rem = elapsed;
    while (rem > 1e-6) {
      const s = Math.min(0.04, rem);
      engine.update(s);
      rem -= s;
    }
  }
  game.render(elapsed);
  syncUI();
}

// Input (matches OpenCard discrete start/end/cancel + 12px slop + Spacebar)
stageBox.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button') || !game?.ready || (mode === 'card' && cardTrialEnded)) return;
  downPt = { x: e.clientX, y: e.clientY };
  if (engine.beginCharge()) {
    inputAt = Date.now();
    game.begin(inputAt);
  }
});
window.addEventListener('pointerup', (e) => {
  if (!downPt || engine?.state !== 'charging') return;
  const dx = e.clientX - downPt.x;
  const dy = e.clientY - downPt.y;
  downPt = null;
  if (dx * dx + dy * dy > 144) {
    engine.cancelCharge();
    return;
  }
  engine.releaseCharge(Math.max(0, (Date.now() - inputAt) / 1000));
});
window.addEventListener('pointercancel', () => {
  downPt = null;
  engine?.cancelCharge();
});
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !e.repeat && game?.ready && engine?.state === 'ready' && !(mode === 'card' && cardTrialEnded)) {
    e.preventDefault();
    engine.beginCharge();
    inputAt = Date.now();
    game.begin(inputAt);
  }
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'Space' && engine?.state === 'charging') {
    e.preventDefault();
    engine.releaseCharge(Math.max(0, (Date.now() - inputAt) / 1000));
  }
});

// UI Controls
document.querySelectorAll('[data-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    mode = btn.dataset.mode;
    if (mode === 'card') currentLevelId = 1;
    startLevel(currentLevelId);
  });
});
document.querySelectorAll('[data-level]').forEach((btn) => {
  btn.addEventListener('click', () => {
    mode = 'landing';
    mapScreen.hidden = true;
    startLevel(Number(btn.dataset.level));
  });
});
el('btn-map').addEventListener('click', () => {
  renderMap();
  mapScreen.hidden = false;
});
el('btn-map-top').addEventListener('click', () => {
  mode = 'landing';
  renderMap();
  mapScreen.hidden = false;
});
el('btn-map-close').addEventListener('click', () => {
  mapScreen.hidden = true;
});
el('btn-restart').addEventListener('click', () => startLevel(currentLevelId));
el('btn-result-retry').addEventListener('click', () => startLevel(currentLevelId));
el('btn-result-next').addEventListener('click', () => startLevel(Math.min(4, currentLevelId + 1)));
el('btn-expand-landing').addEventListener('click', () => {
  mode = 'landing';
  startLevel(1);
});
el('btn-card-retry').addEventListener('click', () => {
  cardTrialEnded = false;
  cardEndScreen.hidden = true;
  startLevel(1);
});
el('btn-card-cta').addEventListener('click', () => {
  mode = 'landing';
  startLevel(1);
});
el('btn-ability').addEventListener('click', () => {
  engine?.useAbility();
  syncUI();
});
el('btn-finale').addEventListener('click', () => {
  if (!engine) return;
  engine.hops = engine.level.goal.hops;
  engine.stars = engine.level.goal.stars;
  engine.manualPerfectHops = engine.level.goal.perfect;
  engine.perfectHops = engine.level.goal.perfect;
  engine._finishLevel();
});

// Guizang deterministic QA debug hooks
window.G = {
  step(n = 60, dt = 1 / 60) {
    for (let i = 0; i < n; i++) {
      game?.advance(dt);
      engine?.update(dt);
      game?.render(dt);
    }
    syncUI();
  },
  upd(n = 30, dt = 1 / 60) {
    for (let i = 0; i < n; i++) engine?.update(dt);
    syncUI();
  },
  setLevel(id) {
    mode = 'landing';
    mapScreen.hidden = true;
    startLevel(id);
  },
  setMode(m) {
    mode = m === 'card' ? 'card' : 'landing';
    startLevel(mode === 'card' ? 1 : currentLevelId);
  },
  openMap() {
    renderMap();
    mapScreen.hidden = false;
  },
  triggerFinale() {
    el('btn-finale').click();
  },
  useAbility() {
    return engine?.useAbility();
  },
  previewLoading(pct = 52) {
    stopLoadingTimers();
    if (pct === false || pct === null) {
      loadingState.previewFreeze = false;
      loadingState.active = false;
      loadingScreen.classList.remove('fade-out');
      loadingScreen.hidden = true;
      return;
    }
    loadingState.previewFreeze = true;
    loadingState.active = true;
    const lvl = HopLevels.find((l) => l.id === currentLevelId);
    if (lvl) el('loading-title').textContent = `第 ${lvl.id} 站 · ${lvl.name}`;
    loadingScreen.classList.remove('fade-out');
    loadingScreen.hidden = false;
    renderLoadingPct(pct);
  },
  snapshot() {
    return engine?.snapshot();
  },
};

window.addEventListener('resize', layoutGame);
startLevel(currentLevelId);
