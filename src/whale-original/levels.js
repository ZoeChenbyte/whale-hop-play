const root = {};
/* Edit campaign content and physics here; the renderer reads the same configs. */
(function (root) {
  'use strict';
  const levels = [
    {
      id: 1,
      name: '世界尽头的南极半岛',
      world: 'road',
      difficulty: 1,
      description:
        '横渡德雷克海峡涌浪，踩稳厚雪冰（5 秒）与透蓝薄冰（3 秒）。沿企鹅护航与巨浪乘风航线跳满 12 台，跃上「一朵巨浪」终点纵身进入南极冰海。',
      goal: { hops: 12, stars: 0, perfect: 0 },
      theme: 'ocean',
      platformRadius: [59, 63],
      gapPattern: [192, 268, 212, 286],
      gapJitter: 0,
      mechanic: '德雷克涌浪 · 一朵浪终点',
      icePattern: ['thick', 'thin', 'thin'],
      iceSeconds: { thick: 5, thin: 3 },
      surgePlatforms: [3, 6, 9, 11],
      surgeConfig: { amplitude: 9, period: 2.6, bonusPoints: 3 },
      milestones: { 4: 'penguin-trail', 8: 'wave-surge', 12: 'polar-plunge' },
      dashHops: 2,
      motion: null,
      starPlatformIds: [],
      heartPlatformIds: [],
      pickupRadius: 36,
      ability: {
        id: 'spring',
        name: '极地弹跳救场',
        uses: 2,
        passive: true,
        extraRadius: 18,
        description: '落点擦过浮冰边缘时自动弹回冰面安全区，本关限 2 次。',
      },
    },
    {
      id: 2,
      name: '建筑接力的世界',
      world: 'candy',
      difficulty: 2,
      description:
        '按莫高窟第 428 窟金刚宝座塔蓝图，落入近侧或远侧金色星圈集齐四大核心构件。每跳驱动敦煌五塔空中天宫逐阶生长，15 跳完工交棒下一站。',
      goal: { hops: 15, stars: 4, perfect: 0 },
      theme: 'dunhuang',
      platformRadius: [55, 60],
      gapPattern: [218, 262, 238],
      gapJitter: 8,
      mechanic: '敦煌营建接力',
      blueprintParts: ['石青琉璃', '金箔飞檐', '藻井斗拱', '宝塔金顶'],
      relayNext: '@千城',
      starOffset: 28,
      starPickupRadius: 21,
      dashHops: 1,
      motion: null,
      starPlatformIds: [2, 4, 6, 9, 12, 15],
      repeatStarsAfter: 15,
      heartPlatformIds: [],
      pickupRadius: 36,
      ability: {
        id: 'magnet',
        name: '构件磁吸',
        uses: 0,
        passive: true,
        description: '落在星光构件下方的金色光圈内即可吸取并飞入宝塔；构件在近侧与远侧交替出现。',
      },
    },
    {
      id: 3,
      name: '当前未知的零号部门',
      world: 'city',
      difficulty: 3,
      description:
        '潜入深井收容区，穿过 3 道周期性撕裂的「无框之门」界点与异界孢子脉动台。趁绿灯封控窗口起跳完成闭门收容，守住 18 台防线。',
      goal: { hops: 18, stars: 0, perfect: 0 },
      theme: 'archive',
      platformRadius: [52, 58],
      gapPattern: [232, 276, 248, 294],
      gapJitter: 7,
      mechanic: '无框之门 · 界点收容',
      dashHops: 1,
      docks: [
        { id: 4, amplitude: 34, period: 3.5, dwell: 1.15 },
        { id: 10, amplitude: 40, period: 3.2, dwell: 0.78 },
        { id: 16, amplitude: 44, period: 3.0, dwell: 0.64 },
      ],
      sporePlatforms: [7, 13],
      sporeSafeSeconds: 4.5,
      motion: null,
      starPlatformIds: [],
      heartPlatformIds: [3, 12],
      pickupRadius: 36,
      ability: {
        id: 'freeze',
        name: '界点封控脉冲',
        uses: 2,
        passive: false,
        duration: 4,
        description: '在无框之门即将合拢时触发，强制锁住异界裂隙与移动轨道 4 秒，本局可用 2 次。',
      },
    },
    {
      id: 4,
      name: '手搓万物实验室',
      world: 'sky',
      difficulty: 4,
      description:
        '前 3 跳在工棚无风/顺逆风完成校准，再踩上 10 电机电动飞行滑板飞越恩施峡谷与长江云海。手动命中中心 4 次点亮试飞灯，跨过 22 台触发 340km/h 流星俯冲。',
      goal: { hops: 22, stars: 0, perfect: 4 },
      theme: 'lab',
      platformRadius: [46, 52],
      gapPattern: [248, 296, 268, 300, 236],
      gapJitter: 5,
      mechanic: '飞行滑板 · 流星试飞',
      windCalibration: { drift: [0, 22, -18], gap: 250, radius: 50 },
      windPattern: [16, -24, 22, -18],
      manualPerfectOnly: true,
      dashHops: 2,
      motion: { fromId: 4, every: 1, amplitude: 14, period: 4.5 },
      starPlatformIds: [],
      heartPlatformIds: [],
      pickupRadius: 36,
      ability: {
        id: 'aim',
        name: 'AI 重心纠偏导航',
        uses: 1,
        passive: false,
        jumps: 3,
        description: '开启后模拟 AI 语音重心纠偏，为接下来 3 次手动起跳实时显示风偏落点预览，本关限 1 次。',
      },
    },
  ];

  levels.forEach((level) => {
    level.playable = true;
  });
  root.HopLevels = levels;
  root.HopActiveLevels = levels;
  root.HopActiveIds = levels.map((level) => level.id);
})(root);

export const HopLevels = root.HopLevels;
export default HopLevels;
export const HopActiveLevels = root.HopActiveLevels;
export const HopActiveIds = root.HopActiveIds;
