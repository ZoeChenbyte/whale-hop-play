import { HopLevels } from './levels.js';

const root = {};
/* Little Hop: dependency-free, deterministic world-space game simulation. */
(function (root) {
  'use strict';

  const MAX_HOLD = 1.22;
  const CHARGE_FALLOFF = 1.1;
  const CHARGE_CYCLE = MAX_HOLD + CHARGE_FALLOFF;
  const MIN_DISTANCE = 30;
  const DISTANCE_PER_SECOND = 300;
  const TOP = 70;
  const EPS = 1e-9;
  const LEVELS = HopLevels;
  const flightSeconds = (distance) => 0.43 + (distance / 396) * 0.18;

  // The carriage physically rests against its contacts during the open interval.
  function dockOffset(motion, time) {
    const phase = (time + motion.phase) % motion.period;
    if (phase <= motion.dwell + EPS || motion.period - phase <= EPS) return 0;
    const travel = (phase - motion.dwell) / (motion.period - motion.dwell);
    return motion.amplitude * Math.sin(Math.PI * travel) ** 2;
  }

  class HopEngine {
    constructor(options = {}) {
      this._fixedSeed = Number.isFinite(options.seed) ? options.seed >>> 0 : null;
      this.mode = options.mode === 'campaign' ? 'campaign' : 'endless';
      this._selectedLevelId = 1;
      this.onEvent = null;
      this.onSuccess = null;
      this.onMiss = null;
      this.onOver = null;
      this.onComplete = null;
      this.reset(options);
    }

    // An argument-less retry keeps the selected mode and level.
    reset(options = {}) {
      options = options && typeof options === 'object' ? options : {};
      if (options.mode === 'campaign' || options.mode === 'endless') this.mode = options.mode;
      const requestedId = Number(options.levelId);
      if (LEVELS.some((level) => level.id === requestedId && level.playable !== false)) {
        this._selectedLevelId = requestedId;
      }
      const firstActive = LEVELS.find((level) => level.playable !== false) || LEVELS[0];
      this.level =
        this.mode === 'campaign'
          ? LEVELS.find((level) => level.id === this._selectedLevelId && level.playable !== false) ||
            firstActive
          : null;
      if (this.mode === 'campaign' && !this.level) {
        throw new Error('Load HopLevels before starting campaign mode.');
      }
      this.seed = this._fixedSeed === null ? (Math.random() * 0xffffffff) >>> 0 : this._fixedSeed;
      this._randomState = this.seed;
      this.time = 0;
      this._motionTime = 0;
      this.score = 0;
      this.combo = 0;
      this.bestCombo = 0;
      this.hops = 0;
      this.perfectHops = 0;
      this.manualPerfectHops = 0;
      this.stars = 0;
      this.shields = 0;
      this.rescues = 0;
      this.coins = 0;
      this._boostCharge = 0;
      this._dashRemaining = 0;
      this._dashActive = false;
      this._abilityUses = this.level && this.level.ability ? this.level.ability.uses : 0;
      this._freezeRemaining = 0;
      this._aimRemaining = 0;
      this._completionEmitted = false;
      this.state = 'ready';
      this._chargeElapsed = 0;
      this._jump = this._landing = this._fall = this._rescue = null;
      this.lastResult = null;
      this.lastJump = null;
      this._labLastTouchdown = null;
      this._antarctic = {
        escortHops: 0,
        escortRescueUsed: false,
        waveSurgeActive: false,
      };
      this.platforms = [
        {
          id: 0,
          x: 0,
          z: 0,
          baseX: 0,
          baseZ: 0,
          r: this.level ? Math.max(...this.level.platformRadius) : 64,
          h: TOP,
          surgeY: 0,
          surgeWindow: false,
          shape: 'square',
          style: 0,
          world: this.level ? this.level.world : 'endless',
          motion: null,
          collectible: null,
          collected: false,
          bonus: null,
          bonusCollected: false,
          createdAt: 0,
        },
      ];
      this._appendPlatform();
      this._appendPlatform();
      this.current = this.platforms[0];
      this.target = this.platforms[1];
      this.player = { x: 0, z: 0, y: TOP, rotation: 0, scaleX: 1, scaleY: 1 };
      this._emit('reset', {
        mode: this.mode,
        level: this.level,
        levelId: this.level ? this.level.id : null,
      });
      return this;
    }

    get charge() {
      return this.chargePower(this._chargeElapsed);
    }
    chargePhase(heldSeconds) {
      const elapsed = Number.isFinite(heldSeconds) ? heldSeconds : this._chargeElapsed;
      return Math.max(0, elapsed) % CHARGE_CYCLE;
    }
    chargePower(heldSeconds) {
      const phase = this.chargePhase(heldSeconds);
      if (phase <= MAX_HOLD) return phase / MAX_HOLD;
      return (CHARGE_CYCLE - phase) / CHARGE_FALLOFF;
    }
    chargeIsFalling(heldSeconds) {
      return this.chargePhase(heldSeconds) > MAX_HOLD;
    }
    get chargeSeconds() {
      return this._chargeElapsed;
    }
    get targetDistance() {
      return Math.hypot(this.target.x - this.player.x, this.target.z - this.player.z);
    }
    get windDrift() {
      const calibration = this.level?.windCalibration;
      if (!calibration) return 0;
      const index = this.target.id - 1;
      if (index < calibration.drift.length) return calibration.drift[index];
      const pattern = this.level.windPattern;
      return pattern[(index - calibration.drift.length) % pattern.length];
    }
    get labTelemetry() {
      if (!this.level?.windCalibration) return null;
      const distance = this.targetDistance || 1;
      const flightStage =
        this.hops < 3 ? 'workshop' : this.hops < 16 ? 'canyon-hoverboard' : 'meteor-5000m';
      return {
        targetId: this.target.id,
        currentId: this.current.id,
        drift: this.windDrift,
        flightStage,
        hoverboardDash: this._dashActive,
        headingX: this._jump?.dx ?? (this.target.x - this.player.x) / distance,
        headingZ: this._jump?.dz ?? (this.target.z - this.player.z) / distance,
        manualCenters: Math.min(this.manualPerfectHops, this.level.goal.perfect),
        complete: this.state === 'complete',
        goalHops: this.level.goal.hops,
        time: this.time,
        lastTouchdown: this._labLastTouchdown,
      };
    }
    get antarcticState() {
      return { ...this._antarctic };
    }
    get departure() {
      const limit = this.current.departureSeconds || 0;
      return {
        limit,
        active: limit > 0 && (this.state === 'ready' || this.state === 'charging'),
        remaining: Math.max(0, limit - (this.current.iceElapsed || 0)),
      };
    }
    get targetHoldMs() {
      return Math.max(
        0,
        ((this.targetDistance - this.windDrift - MIN_DISTANCE) / DISTANCE_PER_SECOND) * 1000,
      );
    }
    dockWindow(heldSeconds, releaseDelay = 0) {
      if (!this.target.dock) return null;
      const distance = MIN_DISTANCE + DISTANCE_PER_SECOND * MAX_HOLD * this.chargePower(heldSeconds);
      const toArrival = releaseDelay + flightSeconds(distance);
      const time = this._motionTime + Math.max(0, toArrival - this._freezeRemaining);
      return {
        order: this.target.dock,
        open: this.target.dockOpen,
        riftState: this.target.riftState || (this.target.dockOpen ? 'sealed' : 'breach'),
        releaseOpen: dockOffset(this.target.motion, time) === 0,
        frozen: this._freezeRemaining > EPS,
      };
    }
    get dockGuide() {
      const held = this.state === 'charging' ? this._chargeElapsed : this.targetHoldMs / 1000;
      return this.dockWindow(held);
    }
    collectiblePosition(platform) {
      const offset = platform.collectible === 'star' ? platform.starOffset || 0 : 0;
      return {
        x: platform.x + (platform.incomingAxis === 'x' ? offset : 0),
        z: platform.z + (platform.incomingAxis === 'z' ? offset : 0),
      };
    }
    get power() {
      const config =
        this.level && this.level.ability
          ? this.level.ability
          : {
              id: 'none',
              name: '鲸鲸金币',
              description: '连续手动成功 3 跳，收集前方金币可自动冲刺 3 台，冲刺得分翻倍。',
              passive: true,
            };
      const active =
        config.id === 'guide' ||
        config.id === 'magnet' ||
        (config.id === 'spring' && this._abilityUses > 0) ||
        (config.id === 'freeze' && this._freezeRemaining > EPS) ||
        (config.id === 'aim' && (this._aimRemaining > 0 || Boolean(this._jump && this._jump.aimed)));
      const remaining =
        config.id === 'freeze'
          ? this._freezeRemaining
          : config.id === 'aim'
            ? this._aimRemaining
            : config.id === 'spring'
              ? this._abilityUses
              : 0;
      return {
        charge: this._boostCharge,
        readyToken: Boolean(
          this.target && this.target.bonus === 'boost' && !this.target.bonusCollected,
        ),
        dashRemaining: this._dashRemaining,
        dashing: this._dashActive,
        coins: this.coins,
        ability: {
          id: config.id,
          name: config.name,
          uses: this._abilityUses,
          active,
          remaining,
          passive: Boolean(config.passive),
          description: config.description,
        },
      };
    }
    get progress() {
      const goal = this.level ? this.level.goal : { hops: 0, stars: 0, perfect: 0 };
      const ratios = [goal.hops ? this.hops / goal.hops : 1];
      if (goal.stars) ratios.push(this.stars / goal.stars);
      const perfect =
        this.level && this.level.manualPerfectOnly ? this.manualPerfectHops : this.perfectHops;
      if (goal.perfect) ratios.push(perfect / goal.perfect);
      return {
        hops: this.hops,
        targetHops: goal.hops,
        stars: this.stars,
        targetStars: goal.stars,
        perfect,
        targetPerfect: goal.perfect,
        ratio: this.level ? Math.min(1, ...ratios) : 0,
        complete: this.state === 'complete',
      };
    }

    useAbility() {
      if (
        !['ready', 'charging'].includes(this.state) ||
        !this.level ||
        !this.level.ability ||
        this._abilityUses <= 0
      ) {
        return false;
      }
      const config = this.level.ability;
      if (config.id === 'freeze') {
        if (this._freezeRemaining > EPS) return false;
        this._freezeRemaining = config.duration;
      } else if (config.id === 'aim') {
        if (this._aimRemaining > 0) return false;
        this._aimRemaining = config.jumps;
      } else {
        return false;
      }
      this._abilityUses--;
      this._emit('ability', {
        id: config.id,
        name: config.name,
        uses: this._abilityUses,
        remaining: this.power.ability.remaining,
        active: true,
      });
      return true;
    }

    // Read-only prediction for a ghost marker. Moving platforms remain visibly marked uncertain.
    previewLanding(heldSeconds) {
      const held = MAX_HOLD * this.chargePower(heldSeconds);
      const distance = MIN_DISTANCE + DISTANCE_PER_SECOND * held + this.windDrift;
      const required = this.targetDistance;
      const duration = flightSeconds(distance);
      const rawX = this.player.x + ((this.target.x - this.player.x) / (required || 1)) * distance;
      const rawZ = this.player.z + ((this.target.z - this.player.z) / (required || 1)) * distance;
      const motionTime = this._motionTime + Math.max(0, duration - this._freezeRemaining);
      const target = this._platformAt(this.target, motionTime);
      const current = this._platformAt(this.current, motionTime);
      const inside =
        this._pointInside(this.target, rawX, rawZ, 0, target) &&
        (!this.target.dock || target.dockOpen);
      const assist =
        !inside &&
        this._springAvailable() &&
        this._pointInside(this.target, rawX, rawZ, this.level.ability.extraRadius, target);
      const safe = assist
        ? this._safePoint(this.target, rawX, rawZ, target)
        : { x: rawX, z: rawZ };
      return {
        x: safe.x,
        z: safe.z,
        y: TOP + (target.surgeY || 0),
        rawX,
        rawZ,
        distance,
        duration,
        targetX: target.x,
        targetZ: target.z,
        platformId: this.target.id,
        onTarget: inside || assist,
        onCurrent: this._pointInside(this.current, rawX, rawZ, 0, current),
        perfect: inside && Math.hypot(rawX - target.x, rawZ - target.z) <= 12 + EPS,
        assisted: assist,
        uncertain: Boolean(this.target.motion && this._freezeRemaining < duration),
      };
    }

    beginCharge() {
      // A manual touchdown accepts the next press during its short visual rebound.
      if (
        this.state === 'landing' &&
        !this._landing.automatic &&
        !this._dashRemaining &&
        !this._goalsMet()
      ) {
        this._landing = null;
        this._restorePose();
        this.state = 'ready';
      }
      if (this.state !== 'ready') return false;
      this.state = 'charging';
      this._chargeElapsed = 0;
      this._emit('charge');
      return true;
    }

    cancelCharge() {
      if (this.state !== 'charging') return false;
      this._chargeElapsed = 0;
      this.state = 'ready';
      this._restorePose();
      this._emit('cancel');
      return true;
    }

    // A monotonic input duration keeps pointer/keyboard holds accurate when rAF is throttled.
    releaseCharge(heldSeconds) {
      if (this.state !== 'charging') return false;
      const held = MAX_HOLD * this.chargePower(heldSeconds);
      const distance = MIN_DISTANCE + DISTANCE_PER_SECOND * held;
      const aimed = this._aimRemaining > 0;
      if (aimed) this._aimRemaining--;
      this._launchJump(distance, held, false, aimed);
      return true;
    }

    _launchJump(distance, held, automatic, aimed = false) {
      distance += automatic ? 0 : this.windDrift;
      const required = this.targetDistance;
      const dx = (this.target.x - this.player.x) / (required || 1);
      const dz = (this.target.z - this.player.z) / (required || 1);
      this._jump = {
        fromX: this.player.x,
        fromZ: this.player.z,
        fromY: this._platformTop(this.current),
        toX: this.player.x + dx * distance,
        toZ: this.player.z + dz * distance,
        dx,
        dz,
        distance,
        required,
        held,
        automatic,
        aimed,
        elapsed: 0,
        duration: automatic
          ? 0.255 + Math.min(0.085, distance / 4200)
          : flightSeconds(distance),
        height: automatic ? 55 + distance * 0.13 : 98 + distance * 0.22,
        spin: automatic ? 0 : dx >= dz ? -1 : 1,
      };
      this.lastJump = { distance, required, held, dx, dz, automatic, aimed };
      if (this.level?.windCalibration && !automatic) {
        this._jump.calibration = {
          launchTargetX: this.target.x,
          launchTargetZ: this.target.z,
          aimX: this._jump.toX - dx * this.windDrift,
          aimZ: this._jump.toZ - dz * this.windDrift,
        };
      }
      this._chargeElapsed = 0;
      this.state = automatic ? 'dashing' : 'jumping';
      this._restorePose();
      this._emit('jump', {
        distance,
        required,
        held,
        duration: this._jump.duration,
        automatic,
        multiplier: automatic ? 2 : 1,
        aimed,
      });
    }

    _launchDash() {
      if (this._dashRemaining <= 0) return;
      if (!this._dashActive) {
        this._dashActive = true;
        this._emit('dash-start', {
          remaining: this._dashRemaining,
          hops: this.hops,
          hoverboardDash: this.level?.world === 'sky',
        });
      }
      this._launchJump(this.targetDistance, 0, true);
    }

    _endDash(reason = 'finished') {
      const wasActive = this._dashActive;
      this._dashActive = false;
      this._dashRemaining = 0;
      if (wasActive) this._emit('dash-end', { reason, hops: this.hops });
    }

    // Pass seconds from requestAnimationFrame. No wall-clock timers are used.
    update(dt) {
      let remaining = Math.min(0.05, Math.max(0, Number.isFinite(dt) ? dt : 0));
      let transitions = 0;
      while (remaining > EPS && transitions++ < 8) {
        const departure = this.departure;
        if (departure.active && remaining >= departure.remaining - EPS) {
          this._advanceTime(departure.remaining);
          remaining = Math.max(0, remaining - departure.remaining);
          this._expirePlatform();
          continue;
        }
        if (this.state === 'charging') {
          this._advanceTime(remaining);
          this._chargeElapsed += remaining;
          this.player.scaleX = 1 + this.charge * 0.19;
          this.player.scaleY = 1 - this.charge * 0.34;
          return;
        }
        if (this.state === 'jumping' || this.state === 'dashing') {
          const j = this._jump;
          const slice = Math.min(remaining, j.duration - j.elapsed);
          j.elapsed += slice;
          this._advanceTime(slice);
          remaining -= slice;
          const t = Math.min(1, j.elapsed / j.duration);
          const arc = Math.sin(Math.PI * t);
          if (j.automatic) {
            j.toX = this.target.x;
            j.toZ = this.target.z;
          }
          const targetTop = this._platformTop(this.target);
          this.player.x = j.fromX + (j.toX - j.fromX) * t;
          this.player.z = j.fromZ + (j.toZ - j.fromZ) * t;
          this.player.y = j.fromY + (targetTop - j.fromY) * t + j.height * arc;
          this.player.rotation = j.spin * Math.PI * 2 * t;
          this.player.scaleX = 1 - arc * 0.045;
          this.player.scaleY = 1 + arc * 0.07;
          if (j.duration - j.elapsed <= EPS) this._resolveLanding();
          continue;
        }
        if (this.state === 'landing') {
          const l = this._landing;
          const slice = Math.min(remaining, l.duration - l.elapsed);
          l.elapsed += slice;
          this._advanceTime(slice);
          remaining -= slice;
          const squash = Math.sin(Math.PI * Math.min(1, l.elapsed / l.duration));
          this.player.scaleX = 1 + squash * 0.13;
          this.player.scaleY = 1 - squash * 0.2;
          if (l.duration - l.elapsed <= EPS) {
            this._landing = null;
            this._restorePose();
            if (this._goalsMet()) this._finishLevel();
            else if (this._dashRemaining > 0) this._launchDash();
            else {
              this._endDash();
              this.state = 'ready';
            }
          }
          continue;
        }
        if (this.state === 'rescuing' || this.state === 'returning') {
          const r = this._rescue;
          const slice = Math.min(remaining, r.duration - r.elapsed);
          r.elapsed += slice;
          this._advanceTime(slice);
          remaining -= slice;
          const t = Math.min(1, r.elapsed / r.duration);
          const ease = 1 - Math.pow(1 - t, 3);
          this.player.x = r.x + (this.current.x - r.x) * ease;
          this.player.z = r.z + (this.current.z - r.z) * ease;
          this.player.y = this._platformTop(this.current) + Math.sin(Math.PI * t) * 85;
          this.player.rotation = Math.sin(Math.PI * t) * r.spin * 0.25;
          if (r.duration - r.elapsed <= EPS) {
            this.player.x = this.current.x;
            this.player.z = this.current.z;
            this.player.y = this._platformTop(this.current);
            this._rescue = null;
            this._restorePose();
            this.state = 'ready';
          }
          continue;
        }
        if (this.state === 'falling') {
          const f = this._fall;
          const slice = Math.min(remaining, f.duration - f.elapsed);
          f.elapsed += slice;
          this._advanceTime(slice);
          remaining -= slice;
          const t = f.elapsed;
          this.player.x = f.x + f.dx * 25 * t;
          this.player.z = f.z + f.dz * 25 * t;
          this.player.y = f.startY - 650 * t * t;
          this.player.rotation = f.spin * t * 2.2;
          if (f.duration - f.elapsed <= EPS) {
            this.state = 'over';
            this._emit('over', {
              reason: f.reason,
              hops: this.hops,
              bestCombo: this.bestCombo,
              perfectHops: this.perfectHops,
            });
          }
          continue;
        }
        this._advanceTime(remaining);
        return;
      }
    }

    // Deterministic scenery planning uses a separate generator, never gameplay RNG.
    sceneryRoute(count = 32) {
      const preview = new HopEngine({
        mode: this.mode,
        levelId: this.level
          ? this.level.id
          : (LEVELS.find((l) => l.playable !== false) || LEVELS[0]).id,
        seed: this.seed,
      });
      const limit = Math.max(3, Math.min(128, Math.floor(count) || 32));
      while (preview.platforms.length < limit) preview._appendPlatform();
      return preview.platforms.map((p) => ({ ...p, motion: p.motion ? { ...p.motion } : null }));
    }

    snapshot() {
      return {
        state: this.state,
        time: this.time,
        seed: this.seed,
        mode: this.mode,
        levelId: this.level ? this.level.id : null,
        progress: this.progress,
        score: this.score,
        combo: this.combo,
        bestCombo: this.bestCombo,
        hops: this.hops,
        perfectHops: this.perfectHops,
        manualPerfectHops: this.manualPerfectHops,
        charge: this.charge,
        departure: this.departure,
        antarctic: this.antarcticState,
        windDrift: this.windDrift,
        labTelemetry: this.labTelemetry,
        stars: this.stars,
        shields: this.shields,
        rescues: this.rescues,
        coins: this.coins,
        power: this.power,
        motionTime: this._motionTime,
        targetHoldMs: this.targetHoldMs,
        player: { ...this.player },
        current: { ...this.current },
        target: { ...this.target },
        platforms: this.platforms.map((p) => ({ ...p })),
      };
    }

    _random() {
      let t = (this._randomState += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    _platformTop(platform) {
      return (platform ? platform.h : TOP) + (platform && platform.surgeY ? platform.surgeY : 0);
    }

    _appendPlatform() {
      const previous = this.platforms[this.platforms.length - 1];
      const id = previous.id + 1;
      const calibration = this.level?.windCalibration;
      const calibrationPad = calibration && id <= calibration.drift.length;
      const axis =
        id === 1 ? 'x' : id === 2 || calibrationPad ? 'z' : this._random() < 0.5 ? 'x' : 'z';
      let distance,
        r,
        collectible = null,
        motion = null,
        dock = 0;
      if (this.level) {
        const level = this.level,
          pattern = level.gapPattern;
        distance = pattern[(id - 1) % pattern.length];
        if (level.gapJitter) distance += (this._random() * 2 - 1) * level.gapJitter;
        distance = Math.round(Math.max(190, Math.min(310, distance)));
        const [minR, maxR] = level.platformRadius;
        r = minR === maxR ? minR : Math.round(minR + this._random() * (maxR - minR));
        if (
          this.stars < level.goal.stars &&
          (level.starPlatformIds.includes(id) || (level.repeatStarsAfter && id > level.repeatStarsAfter))
        ) {
          collectible = 'star';
        }
        if (level.heartPlatformIds.includes(id)) collectible = 'heart';
        const m = level.motion;
        const dockIndex = level.docks?.findIndex((stop) => stop.id === id) ?? -1;
        if (dockIndex >= 0) {
          dock = dockIndex + 1;
          const stop = level.docks[dockIndex];
          motion = {
            axis: axis === 'x' ? 'z' : 'x',
            amplitude: stop.amplitude,
            period: stop.period,
            dwell: stop.dwell,
            phase: (id * 1.37) % stop.period,
          };
        } else if (m && id >= m.fromId && (id - m.fromId) % (m.every || 1) === 0) {
          motion = {
            axis: axis === 'x' ? 'z' : 'x',
            amplitude: m.amplitude,
            period: m.period,
            phase: (id * 1.37) % (Math.PI * 2),
          };
        }
      } else {
        const difficulty = Math.min(1, id / 24);
        distance = id === 1 ? 236 : Math.round(200 + this._random() * (80 + 40 * difficulty));
        r = id === 1 ? 59 : Math.round(64 - this._random() * (10 + 6 * difficulty));
      }
      if (calibrationPad) {
        distance = calibration.gap;
        r = calibration.radius;
      }
      const baseX = previous.baseX + (axis === 'x' ? distance : 0);
      const baseZ = previous.baseZ + (axis === 'z' ? distance : 0);
      const platform = {
        id,
        x: baseX,
        z: baseZ,
        baseX,
        baseZ,
        r,
        h: TOP,
        surge: Boolean(this.level?.surgePlatforms?.includes(id)),
        surgeY: 0,
        surgeWindow: false,
        milestone: this.level?.milestones?.[id] || null,
        anomalySpore: Boolean(this.level?.sporePlatforms?.includes(id)),
        sporeSafeSeconds: this.level?.sporeSafeSeconds || 0,
        sporeElapsed: 0,
        sporeWarned: false,
        shape:
          collectible === 'star'
            ? 'square'
            : collectible === 'heart'
              ? 'circle'
              : id % 3 === 2
                ? 'circle'
                : 'square',
        style: collectible === 'star' ? 3 : collectible === 'heart' ? 5 : id % 6,
        world: this.level ? this.level.world : 'endless',
        motion,
        dock,
        collectible,
        incomingAxis: axis,
        starOffset:
          collectible === 'star' && this.level.starOffset
            ? ((this.level.starPlatformIds.includes(id)
                ? this.level.starPlatformIds.indexOf(id)
                : id) % 2
                ? 1
                : -1) * this.level.starOffset
            : 0,
        collected: false,
        bonus: null,
        bonusCollected: false,
        createdAt: this.time,
      };
      if (calibrationPad) platform.shape = 'square';
      if (this.level?.icePattern) {
        const pattern = this.level.icePattern;
        platform.iceType = pattern[(id - 1) % pattern.length];
        platform.departureSeconds = this.level.iceSeconds[platform.iceType];
        platform.iceElapsed = 0;
      }
      this._positionPlatform(platform);
      this.platforms.push(platform);
    }

    _platformAt(platform, time = this._motionTime) {
      const position = { x: platform.baseX, z: platform.baseZ, surgeY: 0, surgeWindow: false, whaleSurge: false };
      if (platform.surge && this.level?.surgeConfig) {
        const cfg = this.level.surgeConfig;
        const bigWave = platform.id >= 9 && platform.id <= 11;
        const s = Math.sin((time * Math.PI * 2) / cfg.period + platform.id * 1.1);
        position.surgeY = s * cfg.amplitude * (bigWave ? 2 : 1);
        position.surgeWindow = Math.abs(s) <= (bigWave ? 0.62 : 0.48);
        position.whaleSurge = bigWave;
      }
      if (platform.motion) {
        const m = platform.motion;
        if (platform.dock) {
          const offset = dockOffset(m, time);
          position[m.axis] += offset;
          position.dockOpen = offset === 0;
          position.riftState = offset === 0 ? 'sealed' : 'breach';
        } else {
          position[m.axis] += Math.sin((time * Math.PI * 2) / m.period + m.phase) * m.amplitude;
        }
      }
      return position;
    }

    _positionPlatform(platform) {
      const position = this._platformAt(platform);
      platform.x = position.x;
      platform.z = position.z;
      platform.surgeY = position.surgeY || 0;
      platform.surgeWindow = Boolean(position.surgeWindow);
      platform.whaleSurge = Boolean(position.whaleSurge);
      if (platform.dock) {
        platform.dockOpen = position.dockOpen;
        platform.riftState = position.riftState;
      }
    }

    _advanceTime(seconds) {
      if (this.departure.active) this.current.iceElapsed += seconds;
      if (
        this.current?.anomalySpore &&
        ['ready', 'charging'].includes(this.state)
      ) {
        this.current.sporeElapsed += seconds;
        if (!this.current.sporeWarned && this.current.sporeElapsed >= this.current.sporeSafeSeconds) {
          this.current.sporeWarned = true;
          this._emit('spore-overdose', { platform: this.current });
        }
      }
      const oldX = this.current ? this.current.x : 0;
      const oldZ = this.current ? this.current.z : 0;
      this.time += seconds;
      const frozen = Math.min(seconds, this._freezeRemaining);
      this._freezeRemaining = Math.max(0, this._freezeRemaining - frozen);
      this._motionTime += seconds - frozen;
      for (const p of this.platforms) this._positionPlatform(p);
      if (this.player && this.current && ['ready', 'charging', 'landing', 'complete'].includes(this.state)) {
        this.player.x += this.current.x - oldX;
        this.player.z += this.current.z - oldZ;
        this.player.y = this._platformTop(this.current);
      }
    }

    _goalsMet() {
      if (!this.level) return false;
      const g = this.level.goal;
      const perfect = this.level.manualPerfectOnly ? this.manualPerfectHops : this.perfectHops;
      return this.hops >= g.hops && this.stars >= g.stars && perfect >= g.perfect;
    }

    _finishLevel() {
      this.state = 'complete';
      this._endDash('complete');
      if (this._completionEmitted) return;
      this._completionEmitted = true;
      const finaleByWorld = {
        road: 'polar-plunge',
        candy: 'relay-handoff',
        city: 'archive-sealed',
        sky: 'meteor-dive',
      };
      this._emit('complete', {
        level: this.level,
        levelId: this.level.id,
        world: this.level.world,
        finale: finaleByWorld[this.level.world] || 'standard',
        relayNext: this.level.relayNext || null,
        hops: this.hops,
        stars: this.stars,
        perfectHops: this.perfectHops,
        rescues: this.rescues,
        progress: this.progress,
      });
    }

    _collectAt(platform, error) {
      const magneticStar =
        platform.collectible === 'star' &&
        this.level &&
        this.level.ability &&
        this.level.ability.id === 'magnet';
      if (!platform.collectible || platform.collected) return null;
      if (magneticStar && this.level.starPickupRadius) {
        const position = this.collectiblePosition(platform);
        if (Math.hypot(this.player.x - position.x, this.player.z - position.z) > this.level.starPickupRadius + EPS) {
          return null;
        }
      } else if (!magneticStar && error > (this.level ? this.level.pickupRadius : 36) + EPS) {
        return null;
      }
      platform.collected = true;
      if (platform.collectible === 'star') {
        this.stars++;
        if (this.stars === this.level.goal.stars) {
          for (const pad of this.platforms) {
            if (pad.id > platform.id && pad.collectible === 'star') pad.collectible = null;
          }
        }
      }
      if (platform.collectible === 'heart') this.shields = 1;
      return { kind: platform.collectible, platform, stars: this.stars, shields: this.shields };
    }

    _needsManualLanding(id) {
      const level = this.level;
      if (!level) return false;
      if (level.docks?.some((stop) => stop.id === id)) return true;
      if (level.milestones?.[id]) return true;
      return (
        this.stars < level.goal.stars &&
        (level.starPlatformIds.includes(id) || (level.repeatStarsAfter && id > level.repeatStarsAfter))
      );
    }

    _clearDashHops(coinId) {
      const limit = this.level?.dashHops ?? 3;
      let hops = 0;
      while (hops < limit && !this._needsManualLanding(coinId + hops + 1)) hops++;
      return hops;
    }

    _collectBoostAt(platform, error) {
      if (platform.bonus !== 'boost' || platform.bonusCollected || error > 36 + EPS) return null;
      platform.bonusCollected = true;
      this.coins++;
      this._boostCharge = 0;
      this._dashRemaining = this._clearDashHops(platform.id);
      return {
        kind: 'boost',
        name: this.level?.world === 'sky' ? '10电机飞行滑板' : '鲸鲸金币',
        platform,
        coins: this.coins,
        remaining: this._dashRemaining,
      };
    }

    _manualSuccess(platform, collectedBoost) {
      if (collectedBoost) return null;
      if (platform.bonus === 'boost' && !platform.bonusCollected) this._boostCharge = 0;
      this._boostCharge = Math.min(3, this._boostCharge + 1);
      if (this._goalsMet()) return null;
      if (this._boostCharge < 3 || (this.target.bonus === 'boost' && !this.target.bonusCollected)) {
        return null;
      }
      if (
        this._needsManualLanding(this.target.id) ||
        !this._clearDashHops(this.target.id) ||
        (this.level?.docks && this.target.collectible)
      ) {
        return null;
      }
      this.target.bonus = 'boost';
      this.target.bonusCollected = false;
      return { platform: this.target, charge: 3, name: '鲸鲸金币' };
    }

    _springAvailable() {
      return Boolean(
        this.level && this.level.ability && this.level.ability.id === 'spring' && this._abilityUses > 0,
      );
    }

    _pointInside(platform, x, z, extra = 0, center = platform) {
      const dx = x - center.x,
        dz = z - center.z;
      const radius = platform.r - 4 + extra;
      return platform.shape === 'circle'
        ? dx * dx + dz * dz <= radius * radius + EPS
        : Math.abs(dx) <= radius + EPS && Math.abs(dz) <= radius + EPS;
    }

    _safePoint(platform, x, z, center = platform) {
      const dx = x - center.x,
        dz = z - center.z,
        radius = platform.r - 9;
      if (platform.shape === 'circle') {
        const factor = Math.min(1, radius / (Math.hypot(dx, dz) || 1));
        return { x: center.x + dx * factor, z: center.z + dz * factor };
      }
      return {
        x: center.x + Math.max(-radius, Math.min(radius, dx)),
        z: center.z + Math.max(-radius, Math.min(radius, dz)),
      };
    }

    _contains(platform) {
      return this._pointInside(platform, this.player.x, this.player.z);
    }

    _resolveLanding() {
      const j = this._jump;
      if (j.automatic) {
        j.toX = this.target.x;
        j.toZ = this.target.z;
      }
      if (j.calibration) {
        const { aimX, aimZ, launchTargetX, launchTargetZ } = j.calibration;
        const target = this.target;
        const offsetX = j.toX - target.x,
          offsetZ = j.toZ - target.z;
        const along = offsetX * j.dx + offsetZ * j.dz;
        const across = offsetZ * j.dx - offsetX * j.dz;
        const error = Math.hypot(offsetX, offsetZ);
        const wouldHaveCentered =
          Math.hypot(j.toX - launchTargetX, j.toZ - launchTargetZ) <= 12 + EPS;
        const crossedEdge =
          !this._pointInside(target, j.toX, j.toZ) &&
          this._pointInside(target, j.toX, j.toZ, 0, { x: launchTargetX, z: launchTargetZ });
        let feedback = along < 0 ? 'short' : 'long';
        if (error <= 12 + EPS) feedback = 'center';
        else if (
          target.motion &&
          (wouldHaveCentered || crossedEdge || Math.abs(across) > Math.abs(along))
        ) {
          feedback = 'moved';
        }
        this._labLastTouchdown = {
          platformId: target.id,
          time: this.time,
          aimX,
          aimZ,
          actualX: j.toX,
          actualZ: j.toZ,
          targetX: target.x,
          targetZ: target.z,
          feedback,
        };
      }
      this.player.x = j.toX;
      this.player.z = j.toZ;
      this.player.y = this._platformTop(this.target);
      this._restorePose();
      let assistance = null;
      if (!j.automatic && !this._contains(this.target) && this._antarctic.escortHops > 0) {
        if (this._pointInside(this.target, this.player.x, this.player.z, 16)) {
          const safe = this._safePoint(this.target, this.player.x, this.player.z);
          this.player.x = safe.x;
          this.player.z = safe.z;
        } else if (!this._antarctic.escortRescueUsed) {
          const safe = this._safePoint(this.target, this.player.x, this.player.z);
          this.player.x = safe.x;
          this.player.z = safe.z;
          this._antarctic.escortRescueUsed = true;
          assistance = { id: 'penguin-escort', kind: 'penguin-escort', platform: this.target };
        }
      }
      if (
        !j.automatic &&
        !this._contains(this.target) &&
        this._springAvailable() &&
        this._pointInside(this.target, this.player.x, this.player.z, this.level.ability.extraRadius)
      ) {
        const safe = this._safePoint(this.target, this.player.x, this.player.z);
        this.player.x = safe.x;
        this.player.z = safe.z;
        this._abilityUses--;
        assistance = { id: 'spring', kind: 'spring', platform: this.target, uses: this._abilityUses };
      }

      const onDeck = this._contains(this.target);
      const blocked = onDeck && this.target.dock && !this.target.dockOpen;
      if (onDeck && !blocked) {
        const previousPlatform = this.current;
        const error = Math.hypot(this.player.x - this.target.x, this.player.z - this.target.z);
        const perfect = !assistance && error <= 12 + EPS;
        this.combo = perfect ? this.combo + 1 : 0;
        this.bestCombo = Math.max(this.bestCombo, this.combo);
        const basePoints = perfect ? Math.min(10, 2 * this.combo) : 1;
        const multiplier = j.automatic ? 2 : 1;
        let bonusPoints = 0;
        const surgeRide = Boolean(
          !j.automatic && this.target.surge && this.target.surgeWindow && this.level?.surgeConfig,
        );
        const surgeBonus = surgeRide
          ? (this.target.whaleSurge ? 5 : this.level.surgeConfig.bonusPoints || 3)
          : 0;
        if (surgeRide) bonusPoints += surgeBonus;
        const sporeCleared = Boolean(
          !j.automatic && previousPlatform?.anomalySpore && !previousPlatform.sporeWarned,
        );
        if (sporeCleared) bonusPoints += 2;
        const points = basePoints * multiplier + bonusPoints;
        this.score += points;
        this.hops++;
        if (perfect) this.perfectHops++;
        if (perfect && !j.automatic) this.manualPerfectHops++;
        if (this.target.iceType) this.target.iceFoot = { x: this.player.x, z: this.player.z };
        if (j.automatic) this._dashRemaining = Math.max(0, this._dashRemaining - 1);
        if (!j.automatic && this._antarctic.escortHops > 0) this._antarctic.escortHops--;
        this.current = this.target;
        if (surgeRide && this.current.whaleSurge && this.current.departureSeconds) {
          this.current.departureSeconds += 1.5;
        }
        if (this.current.milestone === 'penguin-trail') {
          this._antarctic.escortHops = 3;
          this._antarctic.escortRescueUsed = false;
        }
        this._antarctic.waveSurgeActive = this.current.id >= 8 && this.current.id <= 11;
        const collected = this._collectAt(this.current, error);
        const boost = j.automatic ? null : this._collectBoostAt(this.current, error);
        this.target = this.platforms.find((p) => p.id === this.current.id + 1);
        this._appendPlatform();
        this.platforms = this.platforms.filter((p) => p.id >= this.current.id - 2);
        this._startLanding(j.automatic);
        const spawned = j.automatic ? null : this._manualSuccess(this.current, boost);
        this.lastResult = {
          type: 'land',
          points,
          basePoints,
          bonusPoints,
          multiplier,
          perfect,
          combo: this.combo,
          error,
          automatic: j.automatic,
          assisted: Boolean(assistance),
          surgeRide,
          sporeCleared,
        };
        this._emit('land', {
          points,
          basePoints,
          bonusPoints,
          multiplier,
          perfect,
          combo: this.combo,
          error,
          platform: this.current,
          automatic: j.automatic,
          assisted: Boolean(assistance),
          surgeRide,
          sporeCleared,
        });
        if (assistance?.id === 'penguin-escort') {
          this._emit('penguin-rescue', { platform: this.current });
        }
        if (surgeRide) {
          this._emit('surge-ride', {
            platform: this.current,
            bonus: surgeBonus,
            whaleSurge: Boolean(this.current.whaleSurge),
            iceBonus: this.current.whaleSurge ? 1.5 : 0,
          });
        }
        if (sporeCleared) {
          this._emit('spore-clear', { platform: previousPlatform, bonus: 2 });
        }
        if (this.current.milestone) {
          this._emit('milestone', {
            kind: this.current.milestone,
            platform: this.current,
            hops: this.hops,
          });
        }
        if (this.current.dock) {
          this._emit('gate-sealed', { order: this.current.dock, platform: this.current });
        }
        if (collected) {
          this._emit('collect', collected);
          if (collected.kind === 'star' && this.level?.blueprintParts) {
            const idx = Math.max(0, collected.stars - 1);
            this._emit('blueprint-collect', {
              index: idx,
              name: this.level.blueprintParts[idx] || '天宫构件',
              stars: collected.stars,
              platform: this.current,
            });
          }
        }
        if (assistance) this._emit('assist', assistance);
        if (boost) this._emit('boost-collect', boost);
        if (spawned) this._emit('boost-ready', spawned);
        return;
      }

      if (this._contains(this.current)) {
        const error = Math.hypot(this.player.x - this.current.x, this.player.z - this.current.z);
        const collected = this._collectAt(this.current, error);
        const boost = j.automatic ? null : this._collectBoostAt(this.current, error);
        this._startLanding();
        this.lastResult = { type: 'retry', points: 0 };
        this._emit('retry', { points: 0, platform: this.current });
        if (collected) this._emit('collect', collected);
        if (boost) this._emit('boost-collect', boost);
        return;
      }

      const labMoved = this.level?.world === 'sky' && this._labLastTouchdown?.feedback === 'moved';
      const reason = blocked
        ? 'dock-closed'
        : labMoved
          ? 'moved'
          : j.distance < j.required
            ? 'short'
            : 'long';
      if (blocked && this.target.dock === 1) {
        this._returnToDeck(j, 'returning');
        this.lastResult = { type: 'retry', reason };
        this._emit('dock-retry', { reason, current: this.current, target: this.target });
        return;
      }
      this.combo = 0;
      this._boostCharge = 0;
      this._endDash('miss');
      if (this.shields > 0) {
        this.shields = 0;
        this.rescues++;
        this._returnToDeck(j);
        this.lastResult = { type: 'rescue', reason, error: j.distance - j.required };
        this._emit('rescue', {
          reason,
          current: this.current,
          target: this.target,
          shields: this.shields,
          rescues: this.rescues,
        });
        return;
      }
      this.state = 'falling';
      this._fall = {
        x: this.player.x,
        z: this.player.z,
        startY: this._platformTop(this.target),
        dx: j.dx,
        dz: j.dz,
        spin: j.spin,
        elapsed: 0,
        duration: 0.62,
        reason,
      };
      this._jump = null;
      this.lastResult = { type: 'miss', reason, error: j.distance - j.required };
      this._emit('miss', { reason, error: j.distance - j.required, target: this.target });
    }

    _returnToDeck(jump, state = 'rescuing') {
      this.state = state;
      this._rescue = {
        x: this.player.x,
        z: this.player.z,
        elapsed: 0,
        duration: 0.65,
        spin: jump.spin,
      };
      this._jump = null;
    }

    _startLanding(automatic = false) {
      this.state = 'landing';
      this._landing = { elapsed: 0, duration: automatic ? 0.105 : 0.18, automatic };
      this._jump = null;
    }

    _expirePlatform() {
      this.current.collapsedAt = this.time;
      this.combo = 0;
      this._boostCharge = 0;
      this._chargeElapsed = 0;
      this._endDash('timeout');
      this._restorePose();
      this.state = 'falling';
      this._fall = {
        x: this.player.x,
        z: this.player.z,
        startY: this._platformTop(this.current),
        dx: 0,
        dz: 0,
        spin: 1,
        elapsed: 0,
        duration: 0.62,
        reason: 'timeout',
      };
      this.lastResult = { type: 'miss', reason: 'timeout' };
      this._emit('miss', { reason: 'timeout', target: this.target });
    }

    _restorePose() {
      if (!this.player) return;
      this.player.rotation = 0;
      this.player.scaleX = 1;
      this.player.scaleY = 1;
    }

    _emit(type, detail = {}) {
      const event = { type, time: this.time, score: this.score, coins: this.coins, ...detail };
      if (typeof this.onEvent === 'function') this.onEvent(event);
      const callback =
        type === 'land'
          ? this.onSuccess
          : type === 'miss'
            ? this.onMiss
            : type === 'over'
              ? this.onOver
              : type === 'complete'
                ? this.onComplete
                : null;
      if (typeof callback === 'function') callback(event);
    }
  }

  HopEngine.MAX_HOLD_SECONDS = MAX_HOLD;
  HopEngine.CHARGE_CYCLE_SECONDS = CHARGE_CYCLE;
  HopEngine.MAX_DISTANCE = MIN_DISTANCE + DISTANCE_PER_SECOND * MAX_HOLD;
  HopEngine.LEVELS = LEVELS;
  root.HopEngine = HopEngine;
})(root);

export const HopEngine = root.HopEngine;
export default HopEngine;
