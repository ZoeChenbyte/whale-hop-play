import { createOriginalWorld } from './scene.js';
import { HopWorlds } from './worlds.js';
export function createOriginalVisual(THREE, host, spaceCanvas, canvas, width0, height0) {
  let engine,
    disposed = false,
    ready = false,
    loading = 0,
    activeWorld = 'road',
    reduced = false;
  const ctx = canvas.getContext('2d'),
    game = {
      dataset: {}
    },
    visualFlags = {};
  let width = width0,
    height = height0,
    dpr = Math.min(2, host.pixelRatio),
    unit = 1,
    controlsTop = height0 - 155,
    hudBottom = 245,
    clock = 0;
  let camera = {
      x: 0,
      z: 0
    },
    anchorX = .5,
    particles = [],
    rings = [],
    floaters = [],
    trails = [],
    starDelivery = null,
    finaleState = null;
  let screenShake = 0,
    shakeX = 0,
    shakeY = 0,
    landingPulse = 0,
    joyUntil = 0,
    shyUntil = 0,
    poseJumpAt = 0,
    poseJumpDuration = .55,
    poseLandUntil = 0,
    poseLandAt = -10;
  let faceJoy=0, faceDizzy=0, faceAt=0;
  const recentLandings=[];
  let assetsReady = false,
    firstFramePending = false,
    firstFrameStage = 'idle',
    sceneryKey = '',
    sceneryRoute = [],
    sceneBaseline = 0,
    inputStartedAt = 0;
  const openedBoxes = new Map(),
    sprites = {},
    visualImages = [];
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n)),
    lerp = (a, b, t) => a + (b - a) * t;
  const heldSeconds = () => Math.max(0, (host.now() - inputStartedAt) / 1000);
  const chargeRatio = () => engine?.state === 'charging' ? engine.chargePower(heldSeconds()) : 0;
  const chargeFalling = () => engine?.state === 'charging' && engine.chargeIsFalling(heldSeconds());
  const worldSpace = createOriginalWorld(THREE, host, spaceCanvas, e => host.onFailure(e));
  const coinImage = canvas.createImage(),
    propsImage = canvas.createImage(),
    penguinImage = canvas.createImage(),
    flightImage = canvas.createImage(),
    voxelWhaleImage = canvas.createImage();
  function imageLoad(image, src) {
    return new Promise((resolve, reject) => {
      image.onload = () => {
        if (disposed) return resolve();
        resolve();
      };
      image.onerror = e => reject(e);
      host.imageSource(src).then(source => {if (!disposed) image.src = source;else resolve();}, reject);
    });
  }
  const imagesReady = Promise.all([imageLoad(coinImage, host.media.worlds.coin), ...Object.entries(host.media.sprites).map(async ([name, data]) => {
    const image = canvas.createImage();
    visualImages.push(image);
    await imageLoad(image, data.src);
    sprites[name] = {
      image,
      bounds: data.bounds || [0, 0, image.naturalWidth || image.width || 512, image.naturalHeight || image.height || 512]
    };
  })]);
  function fitScene(t) {
    const current = engine.current,
      target = engine.target;
    const distance = Math.abs(target.x - current.x - (target.z - current.z)) * .82;
    const base = Math.min(1.04, width / 420, height / 780);
    const fitX = (width - 32) / (distance + current.r * 1.64 + target.r * 1.64 + 34);
    const dy = (target.x + target.z - (current.x + current.z)) * .43 / 2;
    const top = -dy - target.h - 125,
      bottom = dy + current.r * .86;
    const minY = hudBottom + 12,
      maxY = controlsTop - 24;
    const fitY = engine.level ? Math.max(.3, (maxY - minY) / (bottom - top)) : base;
    unit = lerp(unit, Math.min(base, fitX, fitY), t);
    const low = minY - top * unit,
      high = maxY - bottom * unit;
    const ideal = (low + high) / 2;
    sceneBaseline = sceneBaseline ? lerp(sceneBaseline, ideal, t) : ideal;
  }
  function project(x, z, y = 0) {
    if (worldSpace) return worldSpace.project(x, z, y);
    return {
      x: width * anchorX + (x - camera.x - z + camera.z) * .82 * unit + shakeX,
      y: (engine.level ? sceneBaseline : Math.min(height * .66, controlsTop - 28 - 124 * unit)) - (x - camera.x + z - camera.z) * .43 * unit - y * unit + shakeY
    };
  }
  function ellipse(x, y, rx, ry, fill, stroke, line = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = line;
      ctx.stroke();
    }
  }
  function polygon(points, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = .8 * unit;
      ctx.stroke();
    }
  }
  function topPath(p, y, r) {
    const pts = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([x, z]) => project(p.x + x, p.z + z, y));
    ctx.beginPath();
    const round = 5 * unit;
    for (let i = 0; i < 4; i++) {
      const a = pts[(i + 3) % 4],
        b = pts[i],
        c = pts[(i + 1) % 4],
        d1 = Math.hypot(a.x - b.x, a.y - b.y),
        d2 = Math.hypot(c.x - b.x, c.y - b.y);
      const from = {
          x: b.x + (a.x - b.x) * round / d1,
          y: b.y + (a.y - b.y) * round / d1
        },
        to = {
          x: b.x + (c.x - b.x) * round / d2,
          y: b.y + (c.y - b.y) * round / d2
        };
      if (!i) ctx.moveTo(from.x, from.y);else ctx.lineTo(from.x, from.y);
      ctx.quadraticCurveTo(b.x, b.y, to.x, to.y);
    }
    ctx.closePath();
    return pts;
  }
  function platformShadow(p) {
    const q = project(p.x + 10, p.z - 7, -4),
      future = p.id > engine.target.id,
      past = p.id < engine.current.id;
    const radius = (p.r * 1.72 + 24) * unit;
    ctx.save();
    ctx.globalAlpha = future ? .045 : past ? .03 : .105;
    ctx.translate(q.x, q.y + 11 * unit);
    ctx.scale(1, .46);
    const shadow = ctx.createRadialGradient(-radius * .12, 0, 0, 0, 0, radius);
    shadow.addColorStop(0, 'rgba(46,82,65,.72)');
    shadow.addColorStop(.48, 'rgba(58,103,82,.22)');
    shadow.addColorStop(1, 'rgba(58,103,82,0)');
    ellipse(0, 0, radius, radius, shadow);
    ctx.restore();
  }
  function whaleTint(hex, whiteAmount) {
    const value = String(hex || '#85dce8').replace('#', '');
    const normalized = value.length === 3 ? value.split('').map(c => c + c).join('') : value;
    const n = parseInt(normalized, 16);
    const mix = channel => Math.round(whiteAmount >= 0 ? channel + (255 - channel) * whiteAmount : channel * (1 + whiteAmount));
    return 'rgb(' + mix(n >> 16 & 255) + ',' + mix(n >> 8 & 255) + ',' + mix(n & 255) + ')';
  }
  function whaleHeartPath() {
    ctx.beginPath();
    ctx.moveTo(0, .47);
    ctx.bezierCurveTo(-.14, .34, -.50, .10, -.50, -.16);
    ctx.bezierCurveTo(-.50, -.44, -.16, -.57, 0, -.28);
    ctx.bezierCurveTo(.16, -.57, .50, -.44, .50, -.16);
    ctx.bezierCurveTo(.50, .10, .14, .34, 0, .47);
    ctx.closePath();
  }
  function drawHeartIcon(x, y, size, color = '#f596bc', shine = true) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.save();
    ctx.translate(.013, .035);
    whaleHeartPath();
    ctx.fillStyle = whaleTint(color, -.15);
    ctx.fill();
    ctx.restore();
    whaleHeartPath();
    const fill = ctx.createLinearGradient(-.3, -.46, .3, .47);
    fill.addColorStop(0, whaleTint(color, .43));
    fill.addColorStop(.43, color);
    fill.addColorStop(1, whaleTint(color, -.08));
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = whaleTint(color, .20);
    ctx.lineWidth = .018;
    ctx.stroke();
    if (shine) {
      ctx.save();
      ctx.translate(-.23, -.24);
      ctx.rotate(-.55);
      ctx.globalAlpha *= .82;
      ellipse(0, 0, .11, .045, '#fff');
      ctx.restore();
      ctx.globalAlpha *= .45;
      ellipse(.23, -.29, .045, .025, '#fff');
    }
    ctx.restore();
  }
  function whaleStarPath() {
    ctx.beginPath();
    ctx.moveTo(0, -.54);
    ctx.bezierCurveTo(.065, -.18, .145, -.075, .47, 0);
    ctx.bezierCurveTo(.145, .075, .065, .18, 0, .54);
    ctx.bezierCurveTo(-.065, .18, -.145, .075, -.47, 0);
    ctx.bezierCurveTo(-.145, -.075, -.065, -.18, 0, -.54);
    ctx.closePath();
  }
  function drawStarIcon(x, y, size, color = '#f8d566', shine = true) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.save();
    ctx.translate(.01, .032);
    whaleStarPath();
    ctx.fillStyle = whaleTint(color, -.16);
    ctx.fill();
    ctx.restore();
    whaleStarPath();
    const fill = ctx.createLinearGradient(-.22, -.45, .27, .47);
    fill.addColorStop(0, whaleTint(color, .53));
    fill.addColorStop(.45, color);
    fill.addColorStop(1, whaleTint(color, -.10));
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = .016;
    ctx.strokeStyle = whaleTint(color, .25);
    ctx.stroke();
    if (shine) {
      ctx.beginPath();
      ctx.moveTo(-.018, -.39);
      ctx.quadraticCurveTo(-.035, -.16, -.20, -.045);
      ctx.quadraticCurveTo(-.035, -.10, -.018, -.39);
      ctx.fillStyle = 'rgba(255,255,255,.72)';
      ctx.fill();
      ellipse(.08, .03, .027, .055, 'rgba(255,255,255,.35)');
    }
    ctx.restore();
  }
  function whalePropLine(points, color, lineWidth = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
    ctx.lineWidth = lineWidth * unit;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  function whaleStickerRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  function drawWhalePlatformDetails(p, topY, c, isTarget) {
    const r = p.r;
    const bottomY = topY - p.h;
    const q = project(p.x, p.z, topY);
    const at = (x, z, y = topY + .25) => project(p.x + x, p.z + z, y);
    const deck = (corners, fill, stroke) => polygon(corners.map(([x, z]) => at(x, z)), fill, stroke);
    const topLine = (points, color, width = 1) => whalePropLine(points.map(([x, z]) => at(x, z)), color, width);

    // Put a decal on a vertical square face without breaking the collision shape.
    const onSide = (face, along, down, draw) => {
      const point = face === 'left' ? at(-r - .2, along, topY - down) : at(along, -r - .2, topY - down);
      ctx.save();
      ctx.translate(point.x, point.y);
      ctx.transform(.82 * unit, (face === 'left' ? .43 : -.43) * unit, 0, unit, 0, 0);
      draw();
      ctx.restore();
    };
    ctx.save();
    if (p.style === 0) {
      // Frosted white starting deck, with tiny aqua details at the outside rim.
      const edge = r - 9;
      ctx.globalAlpha *= .65;
      topLine([[-edge, -edge], [edge, -edge], [edge, edge], [-edge, edge], [-edge, -edge]], '#b7e8f0', 1.1);
      ctx.globalAlpha *= .8;
      onSide('right', -r * .12, 37, () => {
        drawStarIcon(0, 0, 24, '#bceaf0', false);
        ellipse(20, 6, 2, 2, '#cbeef2');
      });
    }
    if (p.style === 1) {
      // A pair of small printed keepsakes. The middle stays completely clear.
      const heart = at(-r * .64, r * .16);
      ctx.save();
      ctx.translate(heart.x, heart.y);
      ctx.scale(1, .56);
      ctx.rotate(-.22);
      ctx.globalAlpha *= .68;
      drawHeartIcon(0, 0, 16 * unit, '#edbbdf', false);
      ctx.restore();
      const star = at(r * .15, r * .68);
      ctx.save();
      ctx.translate(star.x, star.y);
      ctx.scale(1, .58);
      ctx.rotate(.18);
      ctx.globalAlpha *= .75;
      drawStarIcon(0, 0, 17 * unit, '#e9ddff', false);
      ctx.restore();
      onSide('right', 0, 35, () => {
        ctx.beginPath();
        ctx.moveTo(-23, 2);
        ctx.bezierCurveTo(-14, -7, -8, -7, 0, 1);
        ctx.bezierCurveTo(8, 9, 15, 8, 23, 0);
        ctx.strokeStyle = 'rgba(227,242,255,.65)';
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.stroke();
      });
    }
    if (p.style === 2) {
      // The ripple loops hug the perimeter, leaving room for the target ring.
      const rx = r * 1.1597 * unit,
        ry = r * .6081 * unit;
      const phase = reduced ? 0 : Math.sin(clock * 1.25 + p.id) * .008;
      ellipse(q.x, q.y, rx * .92, ry * .92, null, 'rgba(224,255,255,.72)', 2.8 * unit);
      ellipse(q.x, q.y, rx * (.78 + phase), ry * (.78 + phase), null, 'rgba(61,164,215,.27)', 1.8 * unit);
      ellipse(q.x, q.y, rx * .69, ry * .69, null, 'rgba(238,255,255,.48)', 1.1 * unit);
      for (let i = 0; i < 3; i++) {
        const start = .3 + i * 2.0;
        ctx.beginPath();
        ctx.ellipse(q.x, q.y, rx * .85, ry * .85, 0, start, start + .75);
        ctx.strokeStyle = i === 1 ? 'rgba(255,255,255,.83)' : 'rgba(225,255,255,.59)';
        ctx.lineWidth = (i === 1 ? 2.3 : 1.6) * unit;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      for (const angle of [1.15, 3.8, 5.6]) {
        const x = q.x + Math.cos(angle) * rx * .85;
        const y = q.y + Math.sin(angle) * ry * .85;
        ellipse(x, y, 2.4 * unit, 1.3 * unit, 'rgba(241,255,255,.85)');
      }
    }
    if (p.style === 3) {
      // Short lid seams disappear before the flat center landing area.
      const seam = 'rgba(135,88,50,.33)';
      topLine([[0, -r + 5], [0, -r * .62]], seam, 1.2);
      topLine([[0, r * .62], [0, r - 5]], seam, 1.2);
      topLine([[-r + 6, r - 6], [0, r * .79], [r - 6, r - 6]], 'rgba(157,111,68,.24)', .85);
      topLine([[-r + 6, -r + 6], [0, -r * .79], [r - 6, -r + 6]], 'rgba(157,111,68,.18)', .8);

      // Two thin aqua straps near the edges, wrapping over the visible front.
      for (const x of [-r * .72, r * .72]) {
        deck([[x - 3.2, -r + 1], [x + 3.2, -r + 1], [x + 3.2, r - 1], [x - 3.2, r - 1]], 'rgba(91,224,234,.72)');
        topLine([[x - 1.5, -r + 3], [x - 1.5, r - 3]], 'rgba(222,255,253,.65)', .8);
        polygon([at(x - 3.2, -r - .1, topY - .3), at(x + 3.2, -r - .1, topY - .3), at(x + 3.2, -r - .1, bottomY + 7), at(x - 3.2, -r - .1, bottomY + 7)], 'rgba(81,195,210,.68)');
      }

      // Fine folds and corrugation stay on the sides, not on the play surface.
      for (const y of [topY - 8, bottomY + 5]) {
        whalePropLine([at(-r, r - 2, y), at(-r, -r, y), at(r - 2, -r, y)], 'rgba(137,91,50,.20)', .8);
      }
      for (let i = 0; i < 9; i++) {
        const u = -r + 9 + i * (2 * r - 18) / 8;
        whalePropLine([at(u, -r - .12, bottomY + 5), at(u, -r - .12, bottomY + 10 + i % 3)], 'rgba(137,91,50,.22)', .65);
        whalePropLine([at(-r - .12, u, bottomY + 5), at(-r - .12, u, bottomY + 9 + i % 2)], 'rgba(137,91,50,.20)', .65);
      }
      whalePropLine([at(-r + 8, -r - .15, topY - 13), at(-r + 8, -r - .15, bottomY + 12)], 'rgba(243,211,165,.35)', .9);
      onSide('left', r * .03, 35, () => {
        const w = Math.min(74, r * 1.22),
          h = 28;
        ctx.rotate(-.055);
        whaleStickerRect(-w / 2 + 1, -h / 2 + 1.4, w, h, 2.5);
        ctx.fillStyle = 'rgba(101,74,45,.13)';
        ctx.fill();
        whaleStickerRect(-w / 2, -h / 2, w, h, 2.5);
        const sticker = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
        sticker.addColorStop(0, '#a3f4f6');
        sticker.addColorStop(1, '#61dce8');
        ctx.fillStyle = sticker;
        ctx.fill();
        ctx.lineWidth = .7;
        ctx.strokeStyle = 'rgba(236,255,255,.6)';
        ctx.stroke();
        ctx.fillStyle = '#216b83';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '800 7.1px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('WORTHY', -1, -4.4);
        ctx.fillText('CONTENTS', -1, 4.5);
        ctx.beginPath();
        ctx.moveTo(w / 2 - 7, -h / 2 + .8);
        ctx.lineTo(w / 2 - .8, -h / 2 + .8);
        ctx.lineTo(w / 2 - .8, -h / 2 + 7);
        ctx.closePath();
        ctx.fillStyle = 'rgba(229,255,255,.65)';
        ctx.fill();
      });
    }
    if (p.style === 4) {
      const edge = r - 8;
      ctx.save();
      ctx.globalAlpha *= .58;
      topLine([[-edge, -edge], [edge, -edge], [edge, edge]], '#fff7cf', 1.4);
      ctx.restore();
      onSide('right', -r * .08, 35, () => {
        ctx.rotate(.08);
        drawStarIcon(0, 0, 31, '#fff0a0', true);
        drawStarIcon(23, 8, 10, '#fff6c5', false);
      });
    }
    if (p.style === 5) {
      const rx = r * 1.1597 * unit,
        ry = r * .6081 * unit;
      ellipse(q.x, q.y, rx * .89, ry * .89, null, 'rgba(255,228,239,.62)', 1.6 * unit);
      ctx.save();
      ctx.translate(q.x + rx * .20, q.y + ry * .62 + p.h * .55 * unit);
      ctx.rotate(-.10);
      drawHeartIcon(0, 0, 29 * unit, '#ffcbdf', true);
      ctx.restore();
      ellipse(q.x - rx * .42, q.y + ry * .68 + p.h * .51 * unit, 2.2 * unit, 2.2 * unit, 'rgba(255,230,240,.7)');
    }
    ctx.restore();
  }
  function worldPalette(p) {
    if (activeWorld === 'candy' && p.shape !== 'circle') {
      const materials = [{
        top: '#79ba63',
        left: '#8b6244',
        right: '#b58759',
        edge: '#acd78b',
        mark: '#477443'
      }, {
        top: '#b2c9c4',
        left: '#687f82',
        right: '#899f9d',
        edge: '#e1e8d7',
        mark: '#657d78'
      }, {
        top: '#d7ae69',
        left: '#89613f',
        right: '#ad7d47',
        edge: '#f5d293',
        mark: '#8d653b'
      }];
      return materials[p.id % 3];
    }
    const choices = HopWorlds[activeWorld].palettes;
    return choices[p.collectible === 'star' ? 2 : p.collectible === 'heart' ? 1 : p.id % choices.length];
  }
  function drawWorldPlatformDetails(p, topY, c) {
    const r = p.r,
      q = project(p.x, p.z, topY),
      at = (x, z, y = topY + .3) => project(p.x + x, p.z + z, y);
    const clipDeck = () => {
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.ellipse(q.x, q.y, r * 1.1597 * unit, r * .6081 * unit, 0, 0, Math.PI * 2);
      } else topPath(p, topY, r);
      ctx.clip();
    };
    const deck = (points, fill) => {
      ctx.save();
      clipDeck();
      polygon(points.map(([x, z]) => at(x, z)), fill);
      ctx.restore();
    };
    const line = (points, color, width = 1) => {
      ctx.save();
      clipDeck();
      whalePropLine(points.map(([x, z]) => at(x, z)), color, width);
      ctx.restore();
    };
    ctx.save();
    if (activeWorld === 'road') {
      line([[-r * .85, r * .2], [-r * .45, -r * .12], [-r * .1, r * .12]], 'rgba(79,142,181,.48)', 1.1);
      line([[r * .82, -r * .42], [r * .52, -r * .12], [r * .74, r * .16]], 'rgba(255,255,255,.95)', 1.4);
      deck([[-r * .85, -r * .7], [-r * .35, -r * .82], [-r * .54, -r * .4]], 'rgba(255,255,255,.46)');
    } else if (activeWorld === 'candy') {
      if (p.shape !== 'circle') {
        const kind = p.id % 3;
        for (let x = -.75; x < .8; x += .25) for (let z = -.75; z < .8; z += .25) {
          const i = Math.round((x + .75) * 4),
            j = Math.round((z + .75) * 4);
          if ((i * 3 + j * 7 + p.id) % 4 === 0) deck([[r * x, r * z], [r * (x + .22), r * z], [r * (x + .22), r * (z + .22)], [r * x, r * (z + .22)]], kind === 0 ? 'rgba(37,104,36,.25)' : kind === 1 ? 'rgba(51,83,84,.2)' : 'rgba(99,57,23,.15)');
        }
        for (let z = -.75; z < .8; z += kind === 2 ? .25 : .5) line([[-r * .9, r * z], [r * .9, r * z]], kind === 0 ? 'rgba(89,142,60,.24)' : 'rgba(55,75,67,.35)', .8);
        const side = (u, v, y) => project(p.x + u * r, p.z + v * r, topY - y);
        for (const sideId of [0, 1]) for (let y = 12; y < 65; y += 13) for (let x = -.9; x < .8; x += .35) {
          const u = x + Math.floor(y / 13) % 2 * .14,
            v = u + .26;
          const points = sideId === 0 ? [side(u, -1, y), side(v, -1, y), side(v, -1, y + 9), side(u, -1, y + 9)] : [side(-1, u, y), side(-1, v, y), side(-1, v, y + 9), side(-1, u, y + 9)];
          polygon(points, (Math.round(x * 10) + y + p.id) % 3 === 0 ? 'rgba(255,231,170,.23)' : 'rgba(42,54,37,.13)');
        }
        if (kind === 2) {
          const lock = side(0, -1, 26);
          whaleStickerRect(lock.x - 4 * unit, lock.y - 4 * unit, 8 * unit, 10 * unit, unit);
          ctx.fillStyle = '#efce74';
          ctx.fill();
        }
      }
    } else if (activeWorld === 'city') {
      // Dark stone plate with worn brass inlay. Leave the landing mark high contrast.
      for (let i = -.8; i <= .81; i += .4) {
        line([[-r * .9, r * i], [r * .9, r * i]], 'rgba(19,28,37,.48)', .8);
        for (let j = -.7; j <= .71; j += .47) {
          const x = r * (j + (i < 0 ? .08 : 0)),
            z = r * i;
          line([[x, z], [x + r * .1, z + r * .11], [x - r * .02, z + r * .18]], 'rgba(207,225,237,.3)', .55);
        }
      }
      if (p.shape === 'circle') {
        ellipse(q.x, q.y, r * .87 * unit, r * .45 * unit, null, '#a78d64', 1.5 * unit);
        ellipse(q.x, q.y, r * .72 * unit, r * .38 * unit, null, 'rgba(208,183,122,.55)', .8 * unit);
      } else {
        const a = r * .86;
        line([[-a, -a], [-a, a], [a, a], [a, -a], [-a, -a]], '#c3a378', 1.6);
      }
      for (const [x, z] of [[-.58, -.58], [.58, .58], [-.58, .58], [.58, -.58]]) {
        const rivet = at(x * r, z * r);
        ellipse(rivet.x, rivet.y, 2.4 * unit, 1.25 * unit, '#efd39b', '#706448', .65 * unit);
      }
    } else {
      ctx.save();
      clipDeck();
      ctx.beginPath();
      ctx.ellipse(q.x, q.y, r * .86 * unit, r * .45 * unit, 0, Math.PI * .95, Math.PI * 1.8);
      ctx.strokeStyle = 'rgba(255,255,248,.75)';
      ctx.lineWidth = 1.1 * unit;
      ctx.stroke();
      ctx.restore();
      const first = at(-r * .6, r * .48),
        second = at(r * .52, r * .62);
      drawStarIcon(first.x, first.y, 9 * unit, '#d3cedf', false);
      drawStarIcon(second.x, second.y, 6 * unit, '#e3eade', false);
      const diamond = project(p.x - r * .5, p.z - r, topY - 32),
        size = 7.5 * unit;
      polygon([{
        x: diamond.x,
        y: diamond.y - size
      }, {
        x: diamond.x + size * .6,
        y: diamond.y
      }, {
        x: diamond.x,
        y: diamond.y + size
      }, {
        x: diamond.x - size * .6,
        y: diamond.y
      }], 'rgba(207,206,219,.56)');
    }
    ctx.restore();
  }
  function drawCoin(x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(reduced ? 0 : Math.sin(clock * 3) * .055);
    ctx.shadowColor = 'rgba(78,132,98,.2)';
    ctx.shadowBlur = 8 * unit;
    ctx.shadowOffsetY = 2 * unit;
    if (coinImage.complete && coinImage.naturalWidth) {
      const factor = size / Math.max(coinImage.naturalWidth, coinImage.naturalHeight),
        w = coinImage.naturalWidth * factor,
        h = coinImage.naturalHeight * factor;
      ctx.drawImage(coinImage, -w / 2, -h / 2, w, h);
    } else {
      const gradient = ctx.createLinearGradient(-size / 2, -size / 2, size / 2, size / 2);
      gradient.addColorStop(0, '#f5e8bd');
      gradient.addColorStop(.5, '#dfc589');
      gradient.addColorStop(1, '#b59a62');
      ellipse(0, 0, size * .36, size * .42, gradient, '#f9efcf', .8 * unit);
      drawStarIcon(0, 0, size * .35, '#f7eed5');
    }
    ctx.restore();
  }
  function drawRoute() {
    const a = project(engine.current.x, engine.current.z, 2),
      b = project(engine.target.x, engine.target.z, 2);
    ctx.save();
    ctx.strokeStyle = '#6ba18c';
    ctx.globalAlpha = engine.power.dashing ? .32 : .17;
    ctx.lineWidth = engine.power.dashing ? 2.2 * unit : 1.05 * unit;
    ctx.setLineDash([3 * unit, 8 * unit]);
    ctx.lineDashOffset = reduced ? 0 : -clock * 14;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 - 10 * unit, b.x, b.y);
    ctx.stroke();
    ctx.restore();
  }
  function drawLandingGuide() {
    const ability = engine.power.ability;
    if (engine.state !== 'charging' || !(ability.id === 'guide' || ability.id === 'aim' && ability.active)) return;
    const predicted = engine.previewLanding((host.now() - inputStartedAt) / 1000),
      q = project(predicted.x, predicted.z, predicted.y + 2),
      origin = project(engine.player.x, engine.player.z, 72);
    const breakfast = engine.level?.id === 1;
    const color = breakfast ? predicted.onTarget ? '#076677' : '#053c43' : predicted.onTarget ? '#087e79' : '#9c6a31';
    ctx.save();
    ctx.globalAlpha = .84;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.15 * unit;
    ctx.setLineDash([2 * unit, 5 * unit]);
    ctx.beginPath();
    ctx.moveTo(origin.x, origin.y);
    ctx.quadraticCurveTo((origin.x + q.x) / 2, Math.min(origin.y, q.y) - 30 * unit, q.x, q.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ellipse(q.x, q.y, 20 * unit, 10 * unit, 'rgba(244,252,239,.25)', color, 1.35 * unit);
    ellipse(q.x, q.y, 4.5 * unit, 2.4 * unit, breakfast ? '#00fff7' : color, breakfast ? color : undefined, unit);
    ctx.font = '650 ' + Math.max(10, 12 * unit) + 'px system-ui';
    ctx.textAlign = 'center';
    const label = breakfast || predicted.uncertain ? '预计落点' : predicted.perfect ? '正中中心' : predicted.onTarget ? '可以落台' : '调整力度';
    const labelY = q.y - 18 * unit,
      pad = 6 * unit,
      w = ctx.measureText(label).width + pad * 2,
      h = Math.max(16, 20 * unit);
    whaleStickerRect(q.x - w / 2, labelY - h * .72, w, h, 5 * unit);
    ctx.fillStyle = 'rgba(249,253,242,.9)';
    ctx.fill();
    ctx.fillStyle = '#27513d';
    ctx.fillText(label, q.x, labelY);
    ctx.restore();
  }
  function drawPlatform(p) {
    const c = worldPalette(p),
      age = engine.time - p.createdAt;
    const lift = p.id > 2 && age < .35 ? Math.pow(1 - age / .35, 3) * -25 : 0;
    const collapse = p.collapsedAt === undefined ? 0 : Math.min(140, 420 * Math.pow(Math.max(0, engine.time - p.collapsedAt), 2));
    const topY = p.h + (p.surgeY || 0) + lift - collapse,
      bottomY = (p.surgeY || 0) + lift - collapse,
      q = project(p.x, p.z, topY),
      b = project(p.x, p.z, bottomY),
      r = p.r;
    const future = p.id > engine.target.id,
      past = p.id < engine.current.id;
    ctx.save();
    ctx.globalAlpha = future ? .53 : past ? .24 : 1;
    const lotus = activeWorld === 'candy' && p.shape === 'circle';
    if (!worldSpace) {
      if (lotus && propsImage.complete && propsImage.naturalWidth) {
        const w = r * 3.05 * unit,
          h = w * 417 / 642;
        ctx.drawImage(propsImage, 8, 110, 642, 417, q.x - w / 2, q.y - h * .46, w, h);
      } else if (activeWorld === 'road') {
        const n = p.shape === 'circle' ? 10 : 8;
        const flat = p.shape === 'circle' ? Array.from({
          length: n
        }, (_, i) => [Math.cos(i / n * Math.PI * 2) * r, Math.sin(i / n * Math.PI * 2) * r]) : [[-r, -r * .7], [-r * .7, -r], [r * .7, -r], [r, -r * .7], [r, r * .7], [r * .7, r], [-r * .7, r], [-r, r * .7]];
        const top = flat.map(([x, z]) => project(p.x + x, p.z + z, topY));
        const thin = p.iceType === 'thin';
        const bottom = flat.map(([x, z], i) => project(p.x + x * (i % 2 ? .76 : .9), p.z + z * (i % 2 ? .76 : .9), topY - (thin ? 17 : 30)));
        for (let i = 0; i < n; i++) polygon([top[i], top[(i + 1) % n], bottom[(i + 1) % n], bottom[i]], i % 2 ? '#6dbddc' : '#a5dfed');
        polygon(top, thin ? '#9ed9e3' : c.top, '#ffffff');
      } else if (activeWorld === 'sky' && flightImage.complete && flightImage.naturalWidth) {
        const wing = p.id % 2 === 1,
          bounds = wing ? [1160, 140, 990, 450] : [43, 87, 1024, 530];
        const w = r * 3.05 * unit,
          h = w * bounds[3] / bounds[2];
        ctx.drawImage(flightImage, ...bounds, q.x - w / 2, q.y - h * .48, w, h);
      } else if (p.shape === 'circle') {
        const rx = r * 1.1597 * unit,
          ry = r * .6081 * unit;
        const body = ctx.createLinearGradient(q.x - rx, q.y, q.x + rx, b.y + ry * .8);
        body.addColorStop(0, whaleTint(c.right, .13));
        body.addColorStop(.35, c.right);
        body.addColorStop(.83, c.left);
        body.addColorStop(1, whaleTint(c.left, -.035));
        ctx.beginPath();
        ctx.moveTo(q.x - rx, q.y);
        ctx.lineTo(b.x - rx, b.y);
        ctx.ellipse(b.x, b.y, rx, ry, 0, Math.PI, 0, true);
        ctx.lineTo(q.x + rx, q.y);
        ctx.ellipse(q.x, q.y, rx, ry, 0, 0, Math.PI, false);
        ctx.closePath();
        ctx.fillStyle = body;
        ctx.fill();
        // One broad reflection replaces the former dense vertical ribbing.
        ctx.save();
        ctx.clip();
        const sheen = ctx.createLinearGradient(q.x - rx, q.y, q.x + rx * .2, q.y);
        sheen.addColorStop(0, 'rgba(255,255,248,0)');
        sheen.addColorStop(.45, 'rgba(255,255,248,.18)');
        sheen.addColorStop(1, 'rgba(255,255,248,0)');
        ctx.fillStyle = sheen;
        ctx.fillRect(q.x - rx, q.y - ry, rx * 2, p.h * unit + ry * 2);
        ctx.restore();
        const top = ctx.createLinearGradient(q.x - rx * .6, q.y - ry, q.x + rx * .55, q.y + ry);
        top.addColorStop(0, whaleTint(c.top, .26));
        top.addColorStop(.52, c.top);
        top.addColorStop(1, whaleTint(c.top, -.035));
        ellipse(q.x, q.y, rx, ry, top, 'rgba(250,255,243,.7)', .8 * unit);
        ctx.beginPath();
        ctx.ellipse(q.x, q.y, rx * .985, ry * .985, 0, Math.PI * 1.02, Math.PI * 1.82);
        ctx.strokeStyle = 'rgba(255,255,248,.62)';
        ctx.lineWidth = .8 * unit;
        ctx.stroke();
      } else {
        const corners = [[-r, -r], [r, -r], [r, r], [-r, r]],
          top = corners.map(([x, z]) => project(p.x + x, p.z + z, topY)),
          bot = corners.map(([x, z]) => project(p.x + x, p.z + z, bottomY));
        const left = ctx.createLinearGradient(top[3].x, top[3].y, bot[0].x, bot[0].y);
        left.addColorStop(0, whaleTint(c.right, .15));
        left.addColorStop(.42, c.right);
        left.addColorStop(1, whaleTint(c.right, -.065));
        const right = ctx.createLinearGradient(top[0].x, top[0].y, bot[1].x, bot[1].y);
        right.addColorStop(0, whaleTint(c.left, .12));
        right.addColorStop(.55, c.left);
        right.addColorStop(1, whaleTint(c.left, -.055));
        polygon([top[3], top[0], bot[0], bot[3]], left);
        polygon([top[0], top[1], bot[1], bot[0]], right);
        const lip = corners.map(([x, z]) => project(p.x + x, p.z + z, topY - 2.5));
        ctx.save();
        ctx.globalAlpha *= .32;
        polygon([top[3], top[0], lip[0], lip[3]], c.edge);
        polygon([top[0], top[1], lip[1], lip[0]], c.edge);
        ctx.restore();
        const glaze = ctx.createLinearGradient(q.x - r * .65 * unit, q.y - r * .55 * unit, q.x + r * .8 * unit, q.y + r * .7 * unit);
        glaze.addColorStop(0, whaleTint(c.top, .24));
        glaze.addColorStop(.48, c.top);
        glaze.addColorStop(1, whaleTint(c.top, -.035));
        topPath(p, topY, r);
        ctx.fillStyle = glaze;
        ctx.fill();
        ctx.strokeStyle = 'rgba(251,255,244,.64)';
        ctx.lineWidth = .75 * unit;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(top[0].x, top[0].y + 4 * unit);
        ctx.lineTo(bot[0].x, bot[0].y - 3 * unit);
        ctx.strokeStyle = 'rgba(250,255,242,.13)';
        ctx.lineWidth = .8 * unit;
        ctx.stroke();
      }
      if (activeWorld !== 'sky' && !lotus) drawWorldPlatformDetails(p, topY, c);
    }
    if (p.motion) {
      const m = p.motion,
        from = project(p.baseX - (m.axis === 'x' ? m.amplitude : 0), p.baseZ - (m.axis === 'z' ? m.amplitude : 0), topY),
        to = project(p.baseX + (m.axis === 'x' ? m.amplitude : 0), p.baseZ + (m.axis === 'z' ? m.amplitude : 0), topY);
      ctx.save();
      ctx.globalAlpha *= .6;
      ctx.setLineDash([3 * unit, 4 * unit]);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.strokeStyle = '#316b64';
      ctx.lineWidth = 2 * unit;
      ctx.stroke();
      ctx.restore();
    }
    if (p.iceFoot && p.iceElapsed > 0 && collapse < 140) {
      // The simulation retains each floe's wear when the whale leaves or a menu opens.
      const wear = Math.min(1, p.iceElapsed / p.departureSeconds);
      const at = (x, z, drop = 0) => project(p.x + x * r, p.z + z * r, topY + 1.2 - drop);
      const origin = project(p.iceFoot.x, p.iceFoot.z, topY + 1.2);
      const junction = at(-.28, -.24),
        kink = at(-.42, -.21),
        fork = at(-.54, -.48);
      const rim = p.shape === 'circle' ? .85 : .98;
      const crack = (points, growth, weight) => {
        const end = clamp(growth, 0, 1) * (points.length - 1);
        if (end <= 0) return;
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length && i - 1 < end; i++) {
          const t = Math.min(1, end - i + 1),
            a = points[i - 1],
            b = points[i];
          ctx.lineTo(lerp(a.x, b.x, t), lerp(a.y, b.y, t));
        }
        ctx.strokeStyle = 'rgba(240,253,255,.9)';
        ctx.lineWidth = Math.max(1.8, (weight + 1.2) * unit);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(92,196,226,.72)';
        ctx.lineWidth = Math.max(1.0, weight * .85 * unit);
        ctx.stroke();
      };
      ctx.save();
      ctx.lineJoin = 'bevel';
      ctx.lineCap = 'round';
      crack([origin, junction, kink, fork, at(-.74, -.45), at(-rim, -.50)], wear * 1.55, 1.8);
      crack([junction, at(-.20, -.42), at(-.29, -.54), at(-.22, -.88)], (wear - .32) * 1.9, 1.1);
      crack([fork, at(-.46, -.63), at(-.53, -.81)], (wear - .53) * 2.8, 1.05);
      const drop = clamp((wear - .8) / .2, 0, 1);
      if (drop > 0 && p.id === engine.current.id && engine.departure.active) {
        const fall = drop * drop * (p.h + 40);
        const chip = (x, z) => at(x - drop * .17, z - drop * .16, fall);
        polygon([chip(-rim + .1, -.42), chip(-rim, -.50), chip(-rim + .24, -.71)], '#65acbf', '#f1feff');
      }
      ctx.restore();
    }
    if (p.motion) {
      const base = project(p.x, p.z, -4),
        frozen = engine.power.ability.id === 'freeze' && engine.power.ability.active;
      ctx.save();
      ctx.globalAlpha *= frozen ? .42 : .2;
      ellipse(base.x, base.y, (p.r * 1.35 + 8) * unit, (p.r * .68 + 5) * unit, null, frozen ? '#a7d5c4' : '#84ad97', .9 * unit);
      if (frozen) ellipse(base.x, base.y, (p.r * 1.47 + 11) * unit, (p.r * .74 + 7) * unit, null, 'rgba(244,253,237,.8)', .8 * unit);
      ctx.restore();
    }
    if (!worldSpace && p.collectible === 'star' && openedBoxes.has(p.id)) {
      const age = clock - openedBoxes.get(p.id),
        open = clamp(age / .3, 0, 1);
      if (age < 1.6) {
        const corners = side => [[side * r, -r * .8, topY], [side * r, r * .8, topY], [side * (r + open * 22), r * .8, topY + open * 20], [side * (r + open * 22), -r * .8, topY + open * 20]].map(([x, z, y]) => project(p.x + x, p.z + z, y));
        polygon(corners(-1), whaleTint(c.top, .16), 'rgba(250,255,242,.65)');
        polygon(corners(1), '#e8e0df', 'rgba(250,248,239,.65)');
      }
    }
    if (!worldSpace && activeWorld === 'sky') {
      const lab = engine.labTelemetry;
      if (p.id === lab.targetId) {
        const x = p.x - p.r * .78 * lab.headingZ,
          z = p.z + p.r * .78 * lab.headingX;
        const base = project(x, z, topY),
          mast = project(x, z, topY + 24);
        const end = project(x + lab.headingX * lab.drift, z + lab.headingZ * lab.drift, topY + (lab.drift ? 21 : 9));
        ctx.beginPath();
        ctx.moveTo(base.x, base.y);
        ctx.lineTo(mast.x, mast.y);
        ctx.strokeStyle = '#293e4b';
        ctx.lineWidth = 2 * unit;
        ctx.stroke();
        polygon([mast, end, {
          x: mast.x + 3 * unit,
          y: mast.y + 7 * unit
        }], '#f7b56b', '#2e4d51');
      }
      const mark = lab.lastTouchdown;
      if (p.id === mark?.platformId && lab.time - mark.time < 1.5) {
        const aim = project(mark.aimX, mark.aimZ, topY + 2),
          actual = project(mark.actualX, mark.actualZ, topY + 2);
        ellipse(aim.x, aim.y, 6 * unit, 3 * unit, null, '#ecefec', 1.5 * unit);
        ellipse(actual.x, actual.y, 4 * unit, 2.3 * unit, '#59e7db', '#1e575c', unit);
      }
    }
    if (!worldSpace && p.dock) {
      const lateral = p.motion.axis,
        reach = p.r * .73;
      for (const side of [-1, 1]) {
        const x = p.baseX + (lateral === 'x' ? side * reach : 0),
          z = p.baseZ + (lateral === 'z' ? side * reach : 0);
        const lamp = project(x, z, topY + 4);
        ellipse(lamp.x, lamp.y, 5 * unit, 3.2 * unit, p.dockOpen ? '#8afadc' : '#f59469', '#283739', unit);
      }
      if (!p.dockOpen) {
        const a = project(p.x - r * .53, p.z, topY + 10),
          b = project(p.x + r * .53, p.z, topY + 10);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = '#dc946c';
        ctx.lineWidth = 3 * unit;
        ctx.stroke();
      }
    }
    if (p.surge && (p.id === engine.target.id || p.whaleSurge)) {
      ctx.save();
      const crest = p.whaleSurge;
      ctx.globalAlpha = p.surgeWindow ? (crest ? .95 : .82) : (crest ? .56 : .38);
      ellipse(q.x, q.y, (p.r * (crest ? 1.02 : .95)) * unit, (p.r * (crest ? .52 : .48)) * unit, null, p.surgeWindow ? '#9cf6ff' : '#4abce6', (p.surgeWindow ? (crest ? 2.8 : 2.2) : 1.2) * unit);
      ctx.restore();
    }
    if (activeWorld === 'road' && p.id === engine.target.id && engine.antarcticState?.escortHops > 0) {
      ctx.save();
      ctx.globalAlpha *= .62;
      ctx.setLineDash([4 * unit, 3 * unit]);
      ellipse(q.x, q.y, (p.r + 16) * unit, (p.r + 16) * .5 * unit, null, '#76f3ff', 1.6 * unit);
      ctx.restore();
    }
    if (p.anomalySpore && p.id === engine.current.id) {
      const warn = Math.min(1, (p.sporeElapsed || 0) / (p.sporeSafeSeconds || 4.5));
      ctx.save();
      ctx.globalAlpha = .35 + warn * .5;
      ellipse(q.x, q.y, (p.r * .92) * unit, (p.r * .46) * unit, null, warn >= 1 ? '#ff4f5e' : '#ff9d76', (1.4 + warn * 1.4) * unit);
      ctx.restore();
    }
    if (p.id === engine.target.id && p.dock && !p.dockOpen) {
      ellipse(q.x, q.y, 15 * unit, 7.8 * unit, 'rgba(72,52,38,.65)', '#eab479', 1.3 * unit);
      ctx.beginPath();
      ctx.moveTo(q.x - 5 * unit, q.y);
      ctx.lineTo(q.x + 5 * unit, q.y);
      ctx.strokeStyle = '#ffe0ae';
      ctx.lineWidth = 2 * unit;
      ctx.stroke();
    } else if (p.id === engine.target.id && !(p.collectible === 'star' && !p.collected)) {
      const pulse = reduced ? 0 : Math.sin(clock * 3.5) * .06,
        accent = HopWorlds[activeWorld].accent;
      ellipse(q.x, q.y, 18 * unit, 9.5 * unit, 'rgba(249,255,248,.84)', accent, 1.8 * unit);
      ellipse(q.x, q.y, 4.4 * unit, 2.35 * unit, accent);
      ctx.save();
      ctx.globalAlpha *= .28 + pulse;
      ellipse(q.x, q.y, 27 * unit, 14 * unit, null, '#f7fbef', .9 * unit);
      ctx.restore();
    }
    if (p.bonus === 'boost' && !p.bonusCollected) {
      const bob = reduced ? 0 : Math.sin(clock * 3.4) * 4,
        coin = project(p.x, p.z, topY + 60 + bob);
      ctx.save();
      ctx.globalAlpha *= .42;
      const beam = ctx.createLinearGradient(q.x, q.y, q.x, coin.y);
      beam.addColorStop(0, 'rgba(162,215,188,0)');
      beam.addColorStop(1, 'rgba(191,228,205,.2)');
      polygon([{
        x: q.x - 8 * unit,
        y: q.y
      }, {
        x: q.x + 8 * unit,
        y: q.y
      }, {
        x: coin.x + 15 * unit,
        y: coin.y
      }, {
        x: coin.x - 15 * unit,
        y: coin.y
      }], beam);
      ellipse(q.x, q.y, 29 * unit, 15 * unit, null, '#9ac5ad', 1.1 * unit);
      ctx.restore();
      drawCoin(coin.x, coin.y, 62 * unit);
      drawStarIcon(coin.x - 26 * unit, coin.y - 12 * unit, 6.5 * unit, '#eadbb2');
    }
    if (p.collectible && !p.collected) {
      const bob = reduced ? 0 : Math.sin(clock * 3 + p.id) * 3;
      const point = engine.collectiblePosition(p),
        spot = project(point.x, point.z, topY + 1);
      const reward = project(point.x + (p.collectible === 'heart' && p.bonus && !p.bonusCollected ? 25 : 0), point.z, topY + 36 + bob);
      if (p.collectible === 'star' && activeWorld === 'candy') {
        ctx.globalAlpha = past ? .35 : .98;
        const scale = spot.scale || unit,
          radius = (engine.level.starPickupRadius || 20) * scale;
        const shaft = ctx.createLinearGradient(spot.x, spot.y, spot.x, reward.y - 14 * scale);
        shaft.addColorStop(0, 'rgba(255,209,82,.60)');
        shaft.addColorStop(1, 'rgba(255,227,142,0)');
        polygon([{
          x: spot.x - radius,
          y: spot.y
        }, {
          x: spot.x + radius,
          y: spot.y
        }, {
          x: reward.x + radius * 1.18,
          y: reward.y - 14 * scale
        }, {
          x: reward.x - radius * 1.18,
          y: reward.y - 14 * scale
        }], shaft);
        ctx.save();
        ctx.shadowColor = '#ffce45';
        ctx.shadowBlur = 5 * scale;
        ellipse(spot.x, spot.y, radius * 1.13, radius * .59, 'rgba(255,214,94,.30)', '#fff4bc', 2.2 * scale);
        ctx.restore();
        const starSize = 14 * scale;
        const corners = [[0, -1.3], [.27, -.3], [1, 0], [.27, .26], [0, 1.15], [-.25, .27], [-1, 0], [-.25, -.28]];
        polygon(corners.map(([x, y]) => ({
          x: reward.x + x * starSize,
          y: reward.y + y * starSize
        })), '#ffcf58', '#fff8ce');
        ellipse(reward.x - starSize * .68, reward.y - starSize * .98, 1.5 * scale, 1.5 * scale, '#fff7c5');
      } else {
        if (p.collectible === 'star') {
          const radius = engine.level.starPickupRadius || 20;
          ellipse(spot.x, spot.y, radius * 1.1597 * unit, radius * .6081 * unit, 'rgba(255,224,123,.32)', '#906723', 1.5 * unit);
          ctx.beginPath();
          ctx.moveTo(spot.x, spot.y);
          ctx.lineTo(reward.x, reward.y + 12 * unit);
          ctx.strokeStyle = '#906723';
          ctx.lineWidth = unit;
          ctx.stroke();
        }
        ellipse(q.x, q.y, 12 * unit, 6 * unit, 'rgba(247,253,237,.25)');
        ellipse(reward.x, reward.y, 17 * unit, 17 * unit, 'rgba(251,254,244,.6)');
        if (p.collectible === 'star') drawStarIcon(reward.x, reward.y, 25 * unit, '#d4c28e');else drawHeartIcon(reward.x, reward.y, 25 * unit, '#d9b1c2');
      }
    }
    ctx.restore();
  }
  function visibleJumpY(player, heightOfSprite) {
    if (!engine.level) return 70 + (player.y - 70) * clamp((height - 400) / 400, .55, 1);
    const ground = project(player.x, player.z, 70);
    const scale = ground.scale || unit;
    const headroom = Math.max(0, (ground.y - heightOfSprite * scale - (hudBottom + 7)) / scale);
    const rise = (player.y - 70) * .75;
    // Ease into the available headroom to avoid a flat spot or abrupt bend at the apex.
    return 70 + (headroom > 0 ? rise / Math.hypot(1, rise / headroom) : 0);
  }
  function getPlayerVisual() {
    const pl = engine.player,
      alpha = 1;
    const happy = engine.state === 'complete' || engine.state === 'rescuing' || engine.power.dashing || clock < joyUntil && (engine.state === 'ready' || engine.state === 'landing');
    const airborne = ['jumping', 'dashing'].includes(engine.state),
      phase = clamp((clock - poseJumpAt) / poseJumpDuration, 0, 1),
      charge = chargeRatio();
    const dizzy = engine.state === 'falling',
      pose = dizzy ? 'dizzy' : airborne || happy ? 'happy' : engine.state === 'charging' ? 'anticipation' : 'idle';
    const sprite = sprites.continuous || sprites.idle,
      bounds = sprite.bounds;
    // One short cosmetic rebound runs independently of input/state progression.
    const landPhase = (clock - poseLandAt) / .16;
    const rebound = !reduced && !airborne && landPhase >= 0 && landPhase < 1 ? landPhase < .45 ? -.12 * Math.sin(Math.PI * landPhase / .45) : .025 * Math.sin(Math.PI * (landPhase - .45) / .55) : 0;
    visualFlags.squashed = rebound < -.08;
    const baseY = engine.state === 'charging' ? 1 - charge * .27 : engine.state === 'landing' ? 1 : pl.scaleY;
    const baseX = engine.state === 'charging' ? 1 + charge * .17 : engine.state === 'landing' ? 1 : pl.scaleX;
    // Keep the voxel silhouette readable, including in the illustrated fallback.
    const strength = activeWorld === 'candy' ? reduced ? .25 : .82 : 1;
    const sy = 1 + (baseY * (1 + rebound) - 1) * strength,
      sx = 1 + (baseX * (1 - rebound * .55) - 1) * strength;
    const h = 110,
      w = h * bounds[2] / bounds[3];
    visualFlags.expression = pose;
    const dt = Math.min(.05, Math.max(0, clock - faceAt));
    faceAt = clock;
    const ease = 1 - Math.exp(-dt * 19);
    faceJoy += (Number(airborne || happy) - faceJoy) * ease;
    faceDizzy += (Number(dizzy) - faceDizzy) * ease;
    const visualY = airborne || engine.state === 'rescuing' || engine.state === 'returning' ? visibleJumpY(pl, h) : pl.y;
    const q = project(pl.x, pl.z, visualY),
      spriteScale = q.scale || unit,
      bob = engine.state === 'ready' && !reduced ? Math.sin(clock * 2.5) * 1.3 : 0;
    return {
      pl,
      alpha,
      happy,
      airborne,
      phase,
      charge,
      dizzy,
      pose,
      sx,
      sy,
      h,
      w,
      visualY,
      q,
      spriteScale,
      bob,
      sprite,
      bounds
    };
  }
  function drawPlayer() {
    if (engine.state === 'over' || !assetsReady) return;
    const {
      pl,
      alpha,
      happy,
      airborne,
      phase,
      charge,
      dizzy,
      pose,
      sx,
      sy,
      h,
      w,
      visualY,
      q,
      spriteScale,
      bob,
      sprite,
      bounds
    } = getPlayerVisual();
    if (engine.power.dashing) {
      ctx.save();
      ctx.globalAlpha = .4;
      const halo = ctx.createRadialGradient(q.x, q.y - h * .4 * unit, 4 * unit, q.x, q.y - h * .4 * unit, h * .6 * unit);
      halo.addColorStop(0, 'rgba(213,242,205,.22)');
      halo.addColorStop(.7, 'rgba(166,215,181,.1)');
      halo.addColorStop(1, 'rgba(166,215,181,0)');
      ellipse(q.x, q.y - h * .4 * unit, h * .6 * unit, h * .56 * unit, halo);
      if (activeWorld === 'sky') {
        // 10-motor handmade electric hoverboard arc beneath the whale during Lab dash
        ellipse(q.x, q.y + 2 * unit, 28 * unit, 9 * unit, 'rgba(28,44,54,.86)', '#49f2ff', 1.8 * unit);
        for (let m = -2; m <= 2; m++) {
          ellipse(q.x + m * 9.5 * unit, q.y + 4 * unit, 3.2 * unit, 1.5 * unit, '#73fff7');
        }
      }
      ctx.restore();
    }
    if (engine.shields || engine.state === 'rescuing') {
      ctx.save();
      ctx.globalAlpha = engine.state === 'rescuing' ? .65 : .3;
      const bubble = ctx.createRadialGradient(q.x, q.y - h * .45 * unit, 5, q.x, q.y - h * .45 * unit, h * .66 * unit);
      bubble.addColorStop(0, 'rgba(234,249,229,0)');
      bubble.addColorStop(.8, 'rgba(219,241,218,.13)');
      bubble.addColorStop(1, 'rgba(242,226,231,.37)');
      ellipse(q.x, q.y - h * .45 * unit, h * .55 * unit, h * .62 * unit, bubble, '#d8e6d8', .9 * unit);
      ctx.restore();
    }
    // Spring-like travel keeps the face upright; no body spin.
    const tilt = reduced ? 0 : dizzy ? Math.sin(clock * 8) * .06 : 0;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(q.x, q.y - h / 2 * spriteScale * sy + bob * spriteScale);
    ctx.rotate(tilt);
    ctx.scale(spriteScale * sx, spriteScale * sy);
    if (activeWorld === 'candy' && !worldSpace && voxelWhaleImage.naturalWidth) {
      // Rendered from the playable GLB for devices without WebGL.
      const height = 129,
        width = height * voxelWhaleImage.naturalWidth / voxelWhaleImage.naturalHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(q.x, q.y);
      ctx.scale(spriteScale * sx, spriteScale * sy);
      ctx.drawImage(voxelWhaleImage, -width / 2, -height, width, height);
    } else if (activeWorld !== 'candy') {
      ctx.drawImage(sprite.image, ...bounds, -w / 2, -h / 2, w, h);
      drawWhaleFace(w, h, faceJoy, faceDizzy);
      if (finaleState) {
        const fAge = clock - finaleState.start;
        if (fAge >= 0 && fAge < 2.5) {
          const fEnter = Math.min(1, fAge / 0.28);
          const fExit = fAge > 1.4 ? Math.min(1, (fAge - 1.4) / 1.0) : 0;
          const washAlpha = fEnter * (1 - fExit) * 0.38;
          const washCol = activeWorld === 'candy' ? '255,222,128' : activeWorld === 'city' ? '120,255,214' : '142,248,255';
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = washAlpha;
          const spot = ctx.createRadialGradient(0, -h * 0.28, w * 0.06, 0, -h * 0.08, h * 0.62);
          spot.addColorStop(0, 'rgba(255,255,255,0.95)');
          spot.addColorStop(0.45, `rgba(${washCol},0.55)`);
          spot.addColorStop(1, `rgba(${washCol},0)`);
          ellipse(0, -h * 0.08, w * 0.44, h * 0.45, spot);
          ctx.restore();
        }
      }
    }
    ctx.restore();
    if (dizzy) {
      for (let i = 0; i < 3; i++) {
        const a = (reduced ? 0 : clock * 3) + i * Math.PI * 2 / 3;
        drawStarIcon(q.x + Math.cos(a) * w * .5 * unit, q.y - h * unit + Math.sin(a) * 6 * unit, 7 * unit, '#ead58d');
      }
    }
    if (engine.state === 'charging') {
      const t = reduced ? .5 : clock * 1.4 % 1;
      ctx.save();
      ctx.globalAlpha = .3 * (1 - t);
      ellipse(q.x, q.y + 2 * unit, (24 + t * 25) * unit, (9 + t * 10) * unit, null, '#8fbaa0', 1.1 * unit);
      ctx.restore();
      if (charge > .25) {
        drawStarIcon(q.x - w * .56 * unit, q.y - h * .53 * unit, (5 + charge * 4) * unit, '#aec9ac');
        if (charge > .6) drawStarIcon(q.x + w * .5 * unit, q.y - h * .8 * unit, 5 * unit, '#e0d6b8');
      }
    }
  }
  function drawWhaleFace(w,h,joy,dizzy){
    const point=(x,y)=>[w*(x-.5),h*(y-.5)];
    const quadratic=(a,b,c,t)=>a*(1-t)*(1-t)+2*b*t*(1-t)+c*t*t;
    ctx.save();ctx.strokeStyle='#124e59';ctx.fillStyle='#124e59';ctx.lineWidth=2;ctx.lineCap='round';ctx.lineJoin='round';
    // A single opaque path changes geometry. No layered faces or opacity tween.
    for(const x of [.337,.675]){
      const [cx,cy]=point(x,.475),facing=x<.5?1:-1;
      ctx.beginPath();
      for(let j=0;j<=48;j++){
        const t=j/48,a=t*Math.PI*2-Math.PI/2;
        const nx=Math.cos(a)*.65,ny=Math.sin(a)*1.1;
        const half=t<.5?t*2:(t-.5)*2;
        const hx=facing*(t<.5?quadratic(-3.2,.4,3.1,half):quadratic(3.1,.1,-3.2,half));
        const hy=t<.5?quadratic(-2.5,-1.8,.1,half):quadratic(.1,.9,2.2,half);
        const angle=t*Math.PI*3.7,r=t*3.9;
        const px=cx+lerp(lerp(nx,hx,joy),Math.cos(angle)*r,dizzy),py=cy+lerp(lerp(ny,hy,joy),Math.sin(angle)*r,dizzy);
        if(j){ctx.lineTo(px,py);}else{ctx.moveTo(px,py);}
      }
      ctx.stroke();
      const glint=.5*(1-joy)*(1-dizzy);if(glint>.08)ellipse(cx-.4,cy-.6,glint,glint,'#e1ffff');
    }
    // The same closed mouth line morphs into a small dizzy wave; never opens.
    const [mx,my]=point(.505,.512);ctx.lineWidth=1.75;ctx.beginPath();
    for(let j=0;j<=32;j++){
      const t=j/32,half=t<.5?t*2:(t-.5)*2;
      const nx=t<.5?quadratic(-13,-7,0,half):quadratic(0,7,13,half);
      const ny=t<.5?quadratic(2,5,-1,half):quadratic(-1,5,2,half);
      const dx=t<.5?quadratic(-5,-2,0,half):quadratic(0,3,6,half);
      const dy=t<.5?quadratic(4,0,4,half):quadratic(4,8,4,half);
      const px=mx+lerp(nx,dx,dizzy),py=my+lerp(ny,dy,dizzy);if(j){ctx.lineTo(px,py);}else{ctx.moveTo(px,py);}
    }
    ctx.stroke();ctx.restore();
  }
  function drawPlayerShadow() {
    const pl = engine.player;
    if (engine.state === 'falling' || engine.state === 'over') return;
    const above = engine.platforms.find(p => Math.abs(pl.x - p.x) <= p.r && Math.abs(pl.z - p.z) <= p.r);
    if (!above) return;
    const topH = above.h + (above.surgeY || 0);
    const q = project(pl.x, pl.z, topH + 1),
      alt = Math.max(0, pl.y - topH),
      s = 1 + alt / 300,
      r = 28 * unit * s;
    const inArchive = activeWorld === 'city';
    ctx.save();
    ctx.translate(q.x, q.y);
    ctx.scale(1, .36);
    ctx.globalAlpha = (inArchive ? .38 : .16) / (1 + alt / 80);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    shadow.addColorStop(0, inArchive ? '#1d2025' : '#467c5d');
    shadow.addColorStop(1, inArchive ? 'rgba(29,32,37,0)' : 'rgba(70,124,93,0)');
    ellipse(0, 0, r, r, shadow);
    ctx.restore();
  }
  function updateSpaceDepth() {
    const x = reduced ? 0 : clamp(-(camera.x - camera.z) * .035, -16, 16),
      y = reduced ? 0 : clamp((camera.x + camera.z) * .005, 0, 28);
    visualFlags.backdropTransform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(1.14)';
    visualFlags.spaceDepth = reduced ? 'still' : 'layered';
  }
  function drawSpaceProps(near = false) {
    if (!propsImage.complete || !propsImage.naturalWidth || activeWorld === 'road' || activeWorld === 'sky') return;
    const kind = activeWorld === 'candy' ? 'gate' : activeWorld === 'sky' ? 'hoop' : 'crystal',
      bounds = propBounds[kind];
    for (const p of engine.platforms) {
      if (p.id % 2 !== Number(near)) continue;
      const sign = p.id % 4 < 2 ? -1 : 1,
        offset = near ? 156 : 118,
        depth = near ? 1.12 : .55;
      const x = p.baseX + offset * sign,
        z = p.baseZ - offset * sign;
      const q = project(camera.x + (x - camera.x) * depth, camera.z + (z - camera.z) * depth, near ? -8 : 42);
      const w = (near ? 128 : 100) * unit,
        h = w * bounds[3] / bounds[2];
      if (q.y < hudBottom - 10 || q.y - h > controlsTop || q.x + w / 2 < 0 || q.x - w / 2 > width) continue;
      ctx.save();
      ctx.globalAlpha = near ? .82 : .44;
      if (activeWorld === 'city') {
        const bw = w * .63,
          bh = w * .82,
          x = q.x - bw / 2,
          y = q.y - bh;
        polygon([{
          x,
          y
        }, {
          x: x + bw,
          y: y - 8 * unit
        }, {
          x: x + bw + 14 * unit,
          y: y + bh - 12 * unit
        }, {
          x: x + 14 * unit,
          y: y + bh
        }], '#294d60');
        whaleStickerRect(x, y, bw, bh, 5 * unit);
        ctx.fillStyle = '#487d8b';
        ctx.fill();
        ctx.strokeStyle = '#9ee2dd';
        ctx.lineWidth = 1.4 * unit;
        ctx.stroke();
        whaleStickerRect(x + 7 * unit, y + 9 * unit, bw - 14 * unit, bh * .44, 3 * unit);
        ctx.fillStyle = '#183d54';
        ctx.fill();
        ctx.strokeStyle = '#dca5c3';
        ctx.stroke();
        const cx = x + bw / 2,
          cy = y + bh * .32;
        drawStarIcon(cx, cy, bw * .3, '#c5e8c9');
        for (let i = 0; i < 3; i++) ellipse(x + (12 + i * 12) * unit, y + bh * .67, 3 * unit, 2 * unit, i % 2 ? '#e3b9d7' : '#e9d695');
      } else ctx.drawImage(propsImage, ...bounds, q.x - w / 2, q.y - h, w, h);
      ctx.restore();
    }
  }
  function drawPenguinColonies() {
    if (activeWorld !== 'road' || !penguinImage.complete || !penguinImage.naturalWidth) return;
    const span = Math.max(1, controlsTop - hudBottom),
      size = Math.min(104, width * .26),
      drift = reduced ? 0 : clamp((camera.x - camera.z) * .045, -18, 18);
    const colonies = [{
      x: -size * .10 + drift,
      y: hudBottom + span * .24,
      w: size
    }, {
      x: width - size * .82 + drift * .5,
      y: hudBottom + span * .09,
      w: size * .88
    }];
    for (const bank of colonies) {
      const h = bank.w * penguinImage.naturalHeight / penguinImage.naturalWidth;
      ctx.drawImage(penguinImage, bank.x, bank.y, bank.w, h);
    }
  }
  function drawAtmosphere() {
    // The CSS owns the light scene wash. Keep canvas atmosphere quiet and local.
    const span = Math.max(1, controlsTop - hudBottom);
    for (let i = 0; i < 6; i++) {
      const x = width * (i % 2 === 0 ? .08 + i % 3 * .025 : .88 + i % 3 * .02),
        baseY = hudBottom + span * (.15 + i * .12),
        y = baseY + (reduced ? 0 : Math.sin(clock * .4 + i) * 4),
        r = 1 + i % 2 * .6;
      ctx.save();
      ctx.globalAlpha = .2;
      ellipse(x, y, r, r, i % 2 ? '#a7cdb7' : '#f9fdf0');
      ctx.restore();
    }
  }
  function drawStarDelivery() {
    if (!starDelivery || reduced) return;
    const t = (clock - starDelivery.start) / .7;
    if (t >= 1) return;
    const from = project(starDelivery.x, starDelivery.z, starDelivery.h);
    const tip = worldSpace?.towerTip();
    let dest = tip && project(tip.x, tip.z, tip.h);
    if (!dest || dest.x < 18 || dest.x > width - 18 || dest.y < hudBottom + 6 || dest.y > controlsTop) {
      dest = starDelivery.hud;
    }
    const x = lerp(from.x, dest.x, t),
      y = lerp(from.y, dest.y, t) - Math.sin(t * Math.PI) * 36 * unit;
    ctx.save();
    ctx.globalAlpha = Math.min(1, (1 - t) * 6);
    drawStarIcon(x, y, 15 * unit, '#ffe08c');
    ctx.restore();
  }
  function drawEffects() {
    rings.forEach(r => {
      const p = project(r.x, r.z, r.y),
        t = clamp(r.age / .65, 0, 1);
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t) * .54;
      ellipse(p.x, p.y, (22 + t * 52) * unit, (11 + t * 27) * unit, null, r.perfect ? '#53c8d0' : '#8ec6be', 1.65 * (1 - t) * unit);
      if (r.perfect && r.age > .08) {
        const echo = clamp((r.age - .08) / .55, 0, 1);
        ctx.globalAlpha = Math.max(0, 1 - echo) * .31;
        ellipse(p.x, p.y, (14 + echo * 43) * unit, (7 + echo * 22) * unit, null, '#9ce7e2', 1.15 * (1 - echo) * unit);
      }
      ctx.restore();
    });
    trails.forEach((p, i) => {
      const q = project(p.x, p.z, p.y),
        life = p.rush ? .45 : .24;
      ctx.save();
      ctx.globalAlpha = clamp(1 - p.age / life, 0, 1) * (p.rush ? .42 : .12);
      if (p.rush && trails[i + 1]) {
        const next = project(trails[i + 1].x, trails[i + 1].z, trails[i + 1].y);
        ctx.strokeStyle = '#35c5c6';
        ctx.lineWidth = 8 * unit;
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(113,174,138,.18)';
        ctx.shadowBlur = 5 * unit;
        ctx.beginPath();
        ctx.moveTo(q.x, q.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fff1bc';
        ctx.lineWidth = 2.5 * unit;
        ctx.stroke();
      } else ellipse(q.x, q.y, 5.5 * unit, 5.5 * unit, '#b9ddc5');
      ctx.restore();
    });
    particles.forEach(p => {
      const q = project(p.x, p.z, p.y);
      ctx.save();
      ctx.globalAlpha = clamp(1 - p.age / p.life, 0, 1) * .8;
      if (p.kind === 'heart') drawHeartIcon(q.x, q.y, p.size * .88 * unit, '#d8b4c2');else if (p.kind === 'star') drawStarIcon(q.x, q.y, p.size * .88 * unit, '#d7c594');else {
        ellipse(q.x, q.y, p.size * unit, p.size * unit, 'rgba(230,249,223,.28)', '#a8ceb6', .95 * unit);
        ellipse(q.x - p.size * .25 * unit, q.y - p.size * .3 * unit, p.size * .16 * unit, p.size * .16 * unit, '#fafdf1');
      }
      ctx.restore();
    });
    floaters.forEach(f => {
      const p = project(f.x, f.z, f.y + f.age * 55);
      ctx.save();
      ctx.globalAlpha = clamp(1 - f.age / 1.05, 0, 1);
      ctx.fillStyle = f.automatic ? '#28543d' : f.perfect ? '#35634a' : '#315b43';
      ctx.shadowColor = 'rgba(252,255,245,.9)';
      ctx.shadowBlur = 5 * unit;
      ctx.font = '650 ' + Math.max(20, 26 * unit) + 'px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(f.text, p.x, p.y);
      if (f.perfect) {
        ctx.shadowBlur = 0;
        ctx.font = '600 ' + Math.max(10, 10 * unit) + 'px system-ui';
        ctx.letterSpacing = '.7px';
        ctx.fillStyle = '#577f61';
        ctx.fillText(f.automatic ? 'DOUBLE!' : 'PERFECT', p.x, p.y + Math.max(15, 17 * unit));
      }
      ctx.restore();
    });
  }
  function reset(next) {
    engine = next;
    const run = ++loading;
    ready = false;
    assetsReady = false;
    firstFramePending = true;
    firstFrameStage = 'loading';
    clock = 0;
    particles = [];
    rings = [];
    trails = [];
    floaters = [];
    openedBoxes.clear();recentLandings.length=0;
    starDelivery = null;
    finaleState = null;
    screenShake = landingPulse = joyUntil = shyUntil = 0;
    poseLandUntil = poseJumpAt = 0;
    poseLandAt = -10;
    faceJoy = faceDizzy = 0;
    faceAt = 0;
    camera = {
      x: (engine.current.x + engine.target.x) / 2,
      z: (engine.current.z + engine.target.z) / 2
    };
    unit = 1;
    sceneBaseline = 0;
    sceneryKey = '';
    activeWorld = engine.level?.world || 'city';
    fitScene(1);
    host.onProgress(20);
    const world = activeWorld;
    Promise.all([imagesReady, host.resourcesReady.then(() => {
      if (disposed || run !== loading) return;
      return worldSpace.prepareWorld(world).then(()=>host.texturesReady());
    })]).then(() => {
      if (disposed || run !== loading) return;
      assetsReady = true;
      firstFrameStage = 'warm';
      // Keep original Loading until the first active frame has instantiated and loaded lazy textures.
      host.onProgress(80);
    }).catch(e => {
      if (!disposed && run === loading) host.onFailure(e);
    });
  }
  function event(e) {
    if (!engine) return;
    if (e.type === 'jump') {
      poseJumpAt = clock;
      poseJumpDuration = e.duration;
      poseLandUntil = 0;
    }
    if (e.type === 'land') {
      recentLandings.push({id:e.platform.id,x:engine.player.z,z:engine.player.x,y:(e.platform.h + (e.platform.surgeY || 0))+.35,perfect:!!e.perfect,automatic:!!e.automatic,time:engine.time});if(recentLandings.length>24)recentLandings.shift();
      if (!reduced && [1, 2].includes(engine.level?.id)) screenShake = Math.max(screenShake, e.perfect ? .38 : .22);
      poseLandAt = clock;
      poseLandUntil = clock + .65;
      landingPulse = 1;
      joyUntil = e.perfect ? clock + 1.7 : 0;
      shyUntil = 0;
      burst(e.platform, e.perfect);
      floaters.push({
        x: engine.player.x,
        z: engine.player.z,
        y: 150,
        age: 0,
        text: '+' + e.points,
        perfect: e.perfect,
        automatic: !!e.automatic
      });
    }
    if (e.type === 'surge-ride') {
      joyUntil = clock + 1.6;
      burst(e.platform, true);
      floaters.push({ x: engine.player.x, z: engine.player.z, y: 185, age: 0, text: e.whaleSurge ? '巨浪乘风 +' + e.bonus + ' · 冰面+1.5s' : '乘浪 +' + e.bonus, perfect: true, automatic: false });
    }
    if (e.type === 'penguin-rescue') {
      joyUntil = clock + 2.0;
      burst(e.platform, true);
      floaters.push({ x: engine.player.x, z: engine.player.z, y: 188, age: 0, text: '企鹅顶回救场!', perfect: true, automatic: false });
    }
    if (e.type === 'milestone') {
      joyUntil = clock + 2.2;
      burst(e.platform, true);
      if (e.kind === 'polar-plunge') burst(e.platform, true);
      const label = e.kind === 'penguin-trail' ? '企鹅护航' : e.kind === 'wave-surge' ? '巨浪乘风区' : '一朵浪终点';
      floaters.push({ x: engine.player.x, z: engine.player.z, y: 192, age: 0, text: label, perfect: true, automatic: false });
    }
    if (e.type === 'blueprint-collect') {
      floaters.push({ x: engine.player.x, z: engine.player.z, y: 188, age: 0, text: e.name || '天宫构件', perfect: true, automatic: false });
    }
    if (e.type === 'gate-sealed') {
      burst(e.platform, true);
      floaters.push({ x: engine.player.x, z: engine.player.z, y: 185, age: 0, text: '闭门收容', perfect: true, automatic: false });
    }
    if (e.type === 'spore-overdose') {
      shyUntil = clock + 1.2;
      floaters.push({ x: engine.player.x, z: engine.player.z, y: 175, age: 0, text: '孢子溢散!', perfect: false, automatic: false });
    }
    if (e.type === 'spore-clear') {
      floaters.push({ x: engine.player.x, z: engine.player.z, y: 185, age: 0, text: '避疫 +' + e.bonus, perfect: true, automatic: false });
    }
    if (e.type === 'collect') {
      joyUntil = clock + 1.8;
      burst(e.platform, true);
      if (e.kind === 'star') {
        openedBoxes.set(e.platform.id, clock);
        starDelivery = {
          ...engine.collectiblePosition(e.platform),
          h: e.platform.h + 32,
          start: clock,
          hud: host.towerAnchor()
        };
      }
    }
    if (e.type === 'rescue') {
      joyUntil = clock + 2;
      shyUntil = 0;
      burst(engine.current, true);
    }
    if (e.type === 'boost-ready') burst(engine.target, true);
    if (e.type === 'boost-collect') {
      joyUntil = clock + 3;
      burst(engine.current, true);
    }
    if (e.type === 'dash-start') joyUntil = clock + 1;
    if (e.type === 'ability') burst(engine.current, true);
    if (e.type === 'assist') joyUntil = clock + 1.5;
    if (e.type === 'retry') {
      shyUntil = clock + 1.6;
      joyUntil = 0;
    }
    if (e.type === 'miss') {
      joyUntil = shyUntil = 0;
      burst({
        x: engine.player.x,
        z: engine.player.z,
        h: 0
      }, false);
      screenShake = reduced ? 0 : 1;
    }
    if (e.type === 'complete') {
      joyUntil = clock + 3;
      burst(engine.current, true);
      finaleState = { kind: e.finale || 'standard', start: clock, x: engine.current.x, z: engine.current.z };
    }
  }
  function burst(p, perfect) {
    const count = reduced ? 5 : perfect ? 25 : 12;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2,
        speed = perfect ? 65 + Math.random() * 90 : 35 + Math.random() * 55,
        kind = perfect ? i % 5 === 0 ? 'heart' : i % 3 === 0 ? 'star' : 'bubble' : 'bubble';
      particles.push({
        x: p.x,
        z: p.z,
        y: p.h + 4,
        vx: Math.cos(a) * speed,
        vz: Math.sin(a) * speed,
        vy: 110 + Math.random() * 130,
        age: 0,
        life: .6 + Math.random() * .4,
        size: kind === 'bubble' ? 2 + Math.random() * 3 : 4 + Math.random() * 4,
        kind,
        color: kind === 'heart' ? '#f5a6d3' : kind === 'star' ? '#f3e56a' : '#a7fcf5'
      });
    }
    rings.push({
      x: p.x,
      z: p.z,
      y: p.h + 1,
      age: 0,
      perfect
    });
  }
  function advance(dt) {
    if (!disposed && ready) clock += dt;
  }
  function render(dt) {
    if (disposed || !assetsReady || !engine || firstFrameStage === 'waiting') return;
    const warming = !ready;
    const texturesBefore = host.textureCount();
    if (dt) {
      const followsPlayer = worldSpace && !reduced && ['jumping', 'dashing', 'rescuing', 'returning'].includes(engine.state);
      const focusX = (engine.current.x + engine.target.x) / 2 + (followsPlayer ? (engine.player.x - engine.current.x) * .34 : 0);
      const focusZ = (engine.current.z + engine.target.z) / 2 + (followsPlayer ? (engine.player.z - engine.current.z) * .34 : 0);
      const t = reduced ? 1 : 1 - Math.exp(-dt * (engine.power.dashing ? 13 : 4.6));
      camera.x = lerp(camera.x, focusX, t);
      camera.z = lerp(camera.z, focusZ, t);
      anchorX = .5;
      fitScene(1 - Math.exp(-dt * 5));
      screenShake = Math.max(0, screenShake - dt * 4);
      shakeX = Math.sin(clock * 70) * screenShake * 3;
      shakeY = Math.cos(clock * 63) * screenShake * 2;
      landingPulse = Math.max(0, landingPulse - dt * 5);
      particles = particles.filter(p => {
        p.age += dt;
        p.x += p.vx * dt;
        p.z += p.vz * dt;
        p.y += p.vy * dt;
        p.vy -= 700 * dt;
        return p.age < p.life;
      });
      rings = rings.filter(r => (r.age += dt) < .65);
      floaters = floaters.filter(f => (f.age += dt) < 1.05);
      trails = trails.filter(p => (p.age += dt) < (p.rush ? .45 : .24));
      if (['jumping', 'dashing'].includes(engine.state) && !reduced && (!trails.length || trails[trails.length - 1].age >= .029)) {
        const pl = engine.player;
        trails.push({
          x: pl.x,
          z: pl.z,
          y: visibleJumpY(pl, 110) + 28,
          age: 0,
          rush: engine.power.dashing
        });
      }
    }
    const baseline = engine.level ? sceneBaseline : Math.min(height * .66, controlsTop - 28 - 124 * unit),
      routeKey = engine.mode + ':' + engine.level?.id + ':' + engine.seed;
    if (routeKey !== sceneryKey) {
      sceneryKey = routeKey;
      sceneryRoute = engine.sceneryRoute(engine.level ? Math.max(32, engine.level.goal.hops + 8) : 128);
    }
    const visual = getPlayerVisual(),
      whale = {
        visible: engine.state !== 'over',
        x: engine.player.z,
        z: engine.player.x,
        y: visual.visualY + (activeWorld === 'candy' ? 0 : visual.bob),
        scaleX: visual.sx,
        scaleY: visual.sy,
        joy: faceJoy,
        dizzy: faceDizzy
      };
    const tower = activeWorld === 'candy' ? {
      count: engine.stars,
      hops: engine.hops,
      age: starDelivery && !reduced ? clock - starDelivery.start : 1
    } : null;
    worldSpace.update(activeWorld, [width, height, unit * .88, camera.x, camera.z, width * anchorX + shakeX, baseline + shakeY], reduced ? 0 : clock, {
      platforms: engine.platforms,
      time: engine.time,
      currentId: engine.current.id,
      hops:engine.hops,landings:recentLandings,
      targetId: engine.target.id,
      sceneryKey,
      sceneryRoute,
      tower,
      finale: finaleState ? { kind: finaleState.kind, age: Math.max(0, clock - finaleState.start), x: finaleState.x, z: finaleState.z } : null,
      lab: {...engine.labTelemetry,chargeRatio:chargeRatio()},
      antarctic: engine.antarcticState,
      goalHops: engine.level?.goal.hops,
      whale,
      resting: engine.state === 'ready' && !firstFramePending
    });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    if (engine.level) {
      ctx.beginPath();
      ctx.rect(0, hudBottom + 4, width, Math.max(0, controlsTop - hudBottom - 10));
      ctx.clip();
    }
    drawRoute();
    const ordered = engine.platforms.slice().sort((a, b) => b.x + b.z - (a.x + a.z));
    let playerDrawn = false;
    for (const p of ordered) {
      if (!playerDrawn && engine.state === 'falling' && engine.player.x + engine.player.z > p.x + p.z + p.r && engine.player.y < p.h) {
        drawPlayer();
        playerDrawn = true;
      }
      drawPlatform(p);
    }
    drawLandingGuide();
    drawPlayerShadow();
    drawEffects();
    if (!playerDrawn) drawPlayer();
    if (finaleState && assetsReady) {
      const spriteMap = {
        'polar-plunge': 'finalePolar',
        'relay-handoff': 'finaleRelay',
        'archive-sealed': 'finaleArchive',
        'meteor-dive': 'finaleMeteor'
      };
      const sp = sprites[spriteMap[finaleState.kind]];
      const age = clock - finaleState.start;
      if (sp?.image && age >= 0 && age < 2.5) {
        // 3-beat illustrated emblem centered in upper spotlight above hero
        const fq = project(finaleState.x, finaleState.z, engine.player.y);
        const enter = Math.min(1, age / 0.30);
        const easeOut = 1 - Math.pow(1 - enter, 3);
        const exit = age > 1.4 ? Math.min(1, (age - 1.4) / 1.0) : 0;
        const scale = (0.35 + easeOut * 0.70) * (1 - exit * 0.12);
        const bob = Math.sin(clock * 5.2) * 4 * unit;
        const lift = (finaleState.kind === 'meteor-dive' ? -138 : -120) * unit - exit * 24 * unit + bob;
        const w = 148 * unit * scale;
        const h = w * sp.bounds[3] / sp.bounds[2];
        ctx.save();
        ctx.globalAlpha = enter * (1 - exit);
        ctx.drawImage(sp.image, ...sp.bounds, fq.x - w / 2, fq.y + lift - h / 2, w, h);
        ctx.restore();
      }
    }
    ctx.restore();
    drawStarDelivery();
    if (warming) {
      if (firstFrameStage === 'warm' || host.textureCount() !== texturesBefore) {
        const run = loading;
        firstFrameStage = 'waiting';
        host.texturesReady().then(() => {
          if (!disposed && run === loading) firstFrameStage = 'paint';
        }).catch(error => {
          if (!disposed && run === loading) {assetsReady = false;host.onFailure(error);}
        });
        return;
      }
      ready = true;
      firstFrameStage = 'ready';
      host.onProgress(100);
      host.onReady();
    }
    firstFramePending = false;
  }
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  return {
    animation(fn) {
      worldSpace.animation(fn);
    },
    reset,
    event,
    advance,
    render,
    begin(at) {
      inputStartedAt = at;
    },
    get clock() {
      return clock;
    },
    get ready() {
      return ready;
    },
    layout(w, h, hud, controls) {
      width = w;
      height = h;
      hudBottom = hud;
      controlsTop = controls;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      fitScene(1);
    },
    quality(index) {
      worldSpace.setQuality(['low', 'mid', 'high'][index]);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      ++loading;
      worldSpace.dispose();
    }
  };
}
