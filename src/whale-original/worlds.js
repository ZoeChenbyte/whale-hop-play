const root = {};
/* Visual identity for the four active worlds. Physics and goals live in levels.js. */
(function (root) {
  'use strict';
  root.HopWorlds = {
    road: {
      name: '世界尽头的南极半岛',
      eyebrow: 'ANTARCTIC · DRAKE PASSAGE',
      difficulty: '涌浪',
      flavor:
        '横渡风浪翻涌的德雷克海峡。积雪厚冰能站五秒，透蓝薄冰只有三秒；追随企鹅与座头鲸，在终点纵身一跃进入南极冰海。',
      ability: '极地弹跳救场',
      abilityDescription: '落点轻微擦边时自动托回安全冰面，每局可触发 2 次。',
      accent: '#2b88a8',
      glow: '#bee9f7',
      sky: '#dff2fa',
      palettes: [
        { top: '#eefbff', left: '#53a5ce', right: '#95d9ee', edge: '#ffffff', mark: '#4d8bb3' },
        { top: '#d2effb', left: '#2c79ad', right: '#72bedc', edge: '#ffffff', mark: '#4a85a5' },
        { top: '#f4faff', left: '#7aaec9', right: '#b9def0', edge: '#ffffff', mark: '#6692b0' },
      ],
    },
    candy: {
      name: '建筑接力的世界',
      eyebrow: 'DUNHUANG MOGAO 428 · RELAY',
      difficulty: '营建',
      flavor:
        '以莫高窟第 428 窟金刚宝座塔为蓝本，收集石青琉璃、金箔飞檐、藻井斗拱与宝塔金顶，一跳一阶盖起敦煌天宫，交棒 @千城。',
      ability: '构件磁吸',
      abilityDescription: '落在星光构件下方的金色光圈内即可吸取并送上高塔；只落平台中心不一定能收到。',
      accent: '#287a8c',
      glow: '#f6d88c',
      sky: '#f3ebd8',
      palettes: [
        { top: '#2d7a89', left: '#9e3e33', right: '#cb6f49', edge: '#f5d27b', mark: '#1f5a67' },
        { top: '#438972', left: '#8d3b32', right: '#bd6543', edge: '#fbd98a', mark: '#2c6656' },
        { top: '#d9b97c', left: '#8e5135', right: '#bb7e4c', edge: '#ffe8a8', mark: '#7b582c' },
      ],
    },
    city: {
      name: '当前未知的零号部门',
      eyebrow: 'FILE ZERO · RIFT CONTAINMENT',
      difficulty: '收容',
      flavor:
        '深井之下，两界碰撞撕开漆黑的「无框之门」。看准门扉重归青绿封控的瞬间起跳闭门，避开异界孢子溢散。',
      ability: '界点封控脉冲',
      abilityDescription: '在无框之门接触亮起时触发，锁住异界裂隙与移动平台 4 秒。每局可用 2 次，收容盾可救回一次掉落。',
      accent: '#199482',
      glow: '#88ebd8',
      sky: '#1d2b34',
      palettes: [
        { top: '#788896', left: '#26313c', right: '#45535e', edge: '#dfc28d', mark: '#544634' },
        { top: '#8d979f', left: '#343b42', right: '#555d63', edge: '#e4c893', mark: '#62533c' },
        { top: '#8091a0', left: '#243444', right: '#465867', edge: '#dfc28d', mark: '#544634' },
      ],
    },
    sky: {
      name: '手搓万物实验室',
      eyebrow: 'FLIGHT TEST HANGAR · 340KM/H',
      difficulty: '试飞',
      flavor:
        '在冷银航空机库高窗光束下三跳校准顺逆风，踩上白框多旋翼飞行滑板 2.0 飞越测试深坑，点亮四盏试飞灯迎战 5000 米高空 340km/h 流星俯冲。',
      ability: 'AI 重心纠偏导航',
      abilityDescription: '开启后模拟 AI 重心提示，为接下来 3 次手动起跳显示风偏后落点预览；每局限 1 次。',
      accent: '#22c8e8',
      glow: '#88f2ff',
      sky: '#4e5c66',
      palettes: [
        { top: '#dfe6ec', left: '#46525d', right: '#707d88', edge: '#f2f7fa', mark: '#35c8eb' },
        { top: '#d2dbe3', left: '#3d4954', right: '#66737e', edge: '#e6eff5', mark: '#2fb8db' },
        { top: '#dce4eb', left: '#4a5560', right: '#75828d', edge: '#eff5f9', mark: '#46d8f5' },
      ],
    },
  };

  root.HopCreators = {
    road: {
      author: '何香蓓Betty',
      title: '在世界尽头，打开真实的南极半岛！',
      videoUrl: 'https://www.douyin.com/video/7593304568960716038',
      authorUrl:
        'https://www.douyin.com/user/MS4wLjABAAAAzw8vAL2dLdrXU0Cb6BDAKq7RGbAVly4D9Pht9p2ZKno',
      label: '第 1 站灵感 · 极地探索',
    },
    candy: {
      author: '安sir',
      title: '建筑接力生存第八棒 下一棒@千城',
      videoUrl: 'https://v.douyin.com/ojakcp4QU1w/',
      authorUrl:
        'https://www.douyin.com/user/MS4wLjABAAAAmZ87-K498i230_pgkvYQW2u7GZ9UAEPPSOJLINHp25rnoieT1ltOl-Fhfv_xDXHK',
      label: '第 2 站灵感 · 敦煌建塔',
    },
    city: {
      author: '白袋子',
      title: '《零号档案》File Zero【9】· 众生相',
      videoUrl: 'https://www.douyin.com/video/7693099818532605225',
      authorUrl:
        'https://www.douyin.com/user/MS4wLjABAAAAgHDup24uegzJiRzlSD0Oy68di9z75WInX1P8aePmX7s',
      label: '第 3 站灵感 · 无框之门',
    },
    sky: {
      author: '神奇阿宇',
      title: '我造了一块会飞的滑板！',
      videoUrl: 'https://v.douyin.com/zV9S9YaXEsE/',
      authorUrl:
        'https://www.douyin.com/user/MS4wLjABAAAAE5b4OdySsTmJqWpsf5H-xQbQ8m_uNaGkaeguHyz6gPQ',
      secondVideoUrl: 'https://www.douyin.com/video/7437258413941247242',
      secondTitle: '我把自己变成了一颗流星…',
      label: '第 4 站灵感 · 硬核试飞',
    },
  };
})(root);

export const HopWorlds = root.HopWorlds;
export const HopCreators = root.HopCreators;
export default HopWorlds;
