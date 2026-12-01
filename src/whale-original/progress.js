const root = {};
/* Whale Hop campaign progress. Browser-local persistence with v1->v2 migration. */
(function (root) {
  'use strict';

  const KEY = 'little-hop.journey.v1';
  const MAX_SCORE = 1000000000;
  const MAX_COUNT = 1000000;
  const ACTIVE_IDS = [1, 2, 3, 4];
  const ACTIVE_SET = new Set(ACTIVE_IDS);
  const ownObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
  const count = (value, limit = MAX_COUNT) =>
    typeof value === 'number' && Number.isFinite(value) && value >= 0
      ? Math.min(limit, Math.floor(value))
      : 0;
  const freshLevel = () => ({
    completed: false,
    bestScore: 0,
    bestHops: 0,
    bestStars: 0,
    bestPerfect: 0,
    attempts: 0,
  });

  function sanitizeRecord(raw) {
    const item = ownObject(raw) ? raw : {};
    const bestHops = count(item.bestHops);
    return {
      completed: item.completed === true,
      bestScore: count(item.bestScore, MAX_SCORE),
      bestHops,
      bestStars: count(item.bestStars),
      bestPerfect: Math.min(bestHops, count(item.bestPerfect)),
      attempts: count(item.attempts),
    };
  }

  class HopProgress {
    constructor(storage = null, levelCount = 4) {
      this.levelCount =
        Number.isInteger(levelCount) && levelCount >= 1 && levelCount <= 50 ? levelCount : 4;
      this._capacity = Math.max(this.levelCount, ACTIVE_IDS[ACTIVE_IDS.length - 1]);
      this._storage = storage;
      let saved = null;
      try {
        const getter = storage && storage.getItem;
        const raw = typeof getter === 'function' ? getter.call(storage, KEY) : null;
        if (typeof raw === 'string') saved = JSON.parse(raw);
      } catch (_) {
        // Blocked storage or malformed JSON starts safely.
      }
      this.state = this._sanitize(saved);
    }

    _sanitize(saved) {
      const valid = ownObject(saved) && (saved.version === 1 || saved.version === 2) ? saved : {};
      const source = ownObject(valid.levels) ? valid.levels : {};
      const isLegacyV1 = valid.version === 1;
      const levels = {};

      // Migrate legacy v1 records (2,3,4,5) -> (1,2,3,4), dropping archived level 1.
      for (const id of ACTIVE_IDS) {
        const sourceKey = isLegacyV1 ? String(id + 1) : String(id);
        levels[String(id)] = sanitizeRecord(source[sourceKey]);
      }

      let unlocked = ACTIVE_IDS[0];
      for (const id of ACTIVE_IDS) {
        if (id <= unlocked && levels[String(id)].completed) {
          const next = ACTIVE_IDS[ACTIVE_IDS.indexOf(id) + 1];
          unlocked = next !== undefined ? next : this._capacity;
        }
      }

      let rawSelected = valid.selected;
      if (isLegacyV1 && Number.isInteger(rawSelected)) {
        rawSelected = rawSelected >= 2 && rawSelected <= 5 ? rawSelected - 1 : ACTIVE_IDS[0];
      }
      const selected =
        Number.isInteger(rawSelected) && ACTIVE_SET.has(rawSelected) && rawSelected <= unlocked
          ? rawSelected
          : ACTIVE_IDS[0];

      const allActiveClear = ACTIVE_IDS.every((id) => levels[String(id)].completed);
      return {
        version: 2,
        unlocked,
        selected,
        mode: valid.mode === 'endless' && allActiveClear ? 'endless' : 'campaign',
        levels,
      };
    }

    _save() {
      try {
        const setter = this._storage && this._storage.setItem;
        if (typeof setter === 'function') setter.call(this._storage, KEY, JSON.stringify(this.state));
      } catch (_) {
        // Keep in-memory state when storage writes are blocked.
      }
    }

    canPlay(id) {
      return Number.isInteger(id) && ACTIVE_SET.has(id) && id <= this.state.unlocked;
    }

    canPlayEndless() {
      return ACTIVE_IDS.every((id) => this.state.levels[String(id)].completed);
    }

    getLevel(id) {
      if (!Number.isInteger(id) || !ACTIVE_SET.has(id)) return freshLevel();
      return { ...this.state.levels[String(id)] };
    }

    select(mode, levelId = this.state.selected) {
      if ((mode !== 'campaign' && mode !== 'endless') || !this.canPlay(levelId)) return false;
      if (mode === 'endless' && !this.canPlayEndless()) return false;
      this.state.mode = mode;
      this.state.selected = levelId;
      this._save();
      return true;
    }

    record(levelId, result = {}) {
      if (this.state.mode !== 'campaign' || !this.canPlay(levelId)) return this.state;
      const input = ownObject(result) ? result : {};
      const level = this.state.levels[String(levelId)];
      if (!level) return this.state;
      const hops = count(input.hops);
      level.attempts = Math.min(MAX_COUNT, level.attempts + 1);
      level.bestScore = Math.max(level.bestScore, count(input.score, MAX_SCORE));
      level.bestHops = Math.max(level.bestHops, hops);
      level.bestStars = Math.max(level.bestStars, count(input.stars));
      level.bestPerfect = Math.max(level.bestPerfect, Math.min(hops, count(input.perfectHops)));
      if (input.complete === true) {
        level.completed = true;
        const nextIndex = ACTIVE_IDS.indexOf(levelId) + 1;
        const next = nextIndex < ACTIVE_IDS.length ? ACTIVE_IDS[nextIndex] : this._capacity;
        this.state.unlocked = Math.max(this.state.unlocked, next);
      }
      this._save();
      return this.state;
    }
  }

  HopProgress.KEY = KEY;
  HopProgress.MAX_SCORE = MAX_SCORE;
  HopProgress.MAX_COUNT = MAX_COUNT;
  HopProgress.ACTIVE_IDS = ACTIVE_IDS;
  root.HopProgress = HopProgress;
})(root);

export const HopProgress = root.HopProgress;
export default HopProgress;
