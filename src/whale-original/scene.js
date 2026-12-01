// Current four-world source; host boundaries and exact baked textures only.
export function createOriginalWorld(THREE,host,canvas,onFailure){
var OriginalWorld = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/food-visual-config.js
  var FOOD_VISUAL_CONFIG, FOOD_RENDER_CONFIG, foodParams, DRESSED_TABLE, TABLE_SETTING, WINDOW_LIGHT, FOOD_STUDIO, EGG_TABLE, BREAKFAST_SETTING;
  var init_food_visual_config = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/food-visual-config.js"() {
      FOOD_VISUAL_CONFIG = {
        // Approved rollout: all food-world pads. 'single' and 'legacy' remain for comparison.
        landingMode: "all",
        samplePlatformId: 0,
        whaleVisualScale: 1,
        whaleHeight: 110,
        // Approved GLB grows uniformly by 30%; its apex stays at the original footplane.
        toastWidth: 130,
        toastDepth: 94,
        toastHeight: 40,
        eggScale: 1,
        eggHeight: 14,
        sauceThickness: 0.9,
        pedestalRadius: 62,
        pedestalHeight: 24,
        environmentScale: 1,
        riceLayout: {
          floorY: -32,
          opening: [
            { side: 1, position: [660, 300], size: 650 },
            { side: -1, position: [500, 950], size: 800 }
          ],
          continuation: { spacing: 405, advance: 240, sideDistance: 320, size: 235 }
        },
        camera: { fov: 39, near: 3, far: 15e3, previewPosition: [160, 125, 200], previewTarget: [0, -35, 0] },
        quality: "mid",
        qualityLevels: { low: { dpr: 1, shadow: 512 }, mid: { dpr: 1.5, shadow: 768 }, high: { dpr: 2, shadow: 1024 } },
        budgets: { landingDownloadBytes: 2e6, landingTriangles: 15e3, applicationBytes: 8e6 }
      };
      FOOD_RENDER_CONFIG = {
        enabled: new URLSearchParams("").get("foodRender") !== "legacy",
        exposure: 1.02,
        table: { color: "#d6a85f", roughness: 0.88, bumpScale: 0.075, repeat: 100, variation: 0.012 },
        key: { color: "#fff4e6", intensity: 3.25, screenRight: 250, screenUp: 140, height: 1e3 },
        fill: { sky: "#fffaf0", ground: "#8c7355", intensity: 0.72 },
        rim: { color: "#ffffff", intensity: 0.22 },
        environment: { intensity: 0.52, room: "#a6a5a1", cards: ["#ffffff", "#f4f2ed", "#dddcd7"], blur: 0.28 },
        shadow: { normalBias: 0.12, bias: -8e-5, radius: 3 },
        materialAdjustments: { toast: 0, rice: 0, eggWhite: 0, yolk: 0, sauce: 0 }
      };
      foodParams = new URLSearchParams("");
      DRESSED_TABLE = FOOD_RENDER_CONFIG.enabled && foodParams.get("foodScene") !== "plain" && !["round1", "round2"].includes(foodParams.get("foodMaterial"));
      TABLE_SETTING = {
        height: -8,
        tileWidth: 230,
        bump: 0.75,
        finishTint: "#fcf3e3",
        saucerRadius: 73,
        foreground: { side: 1, position: [-92, -239], size: 235 },
        key: { screenRight: 470, screenUp: 245, height: 860, radius: 4 },
        // World X/Z. The camera looks along the positive diagonal.
        towers: [
          { side: 1, position: [511, 252], size: 444 },
          { side: -1, position: [590, 874], size: 730 }
        ],
        opening: [
          { kind: "eggs", x: -260, z: 15, width: 215, angle: -0.6, side: -1 },
          { kind: "bowl", x: 16, z: 467, width: 221, angle: -0.6, side: -1 }
        ],
        clusters: [
          [{ kind: "bowl", advance: 35, side: 1, distance: 185, width: 200 }, { kind: "eggs", advance: 215, side: -1, distance: 184, width: 195 }],
          [{ kind: "eggs", advance: 55, side: -1, distance: 192, width: 164 }, { kind: "bowl", advance: 238, side: 1, distance: 205, width: 208 }]
        ]
      };
      WINDOW_LIGHT = DRESSED_TABLE && foodParams.get("foodLight") !== "previous" && (!foodParams.has("foodMaterial") || foodParams.get("foodMaterial") === "round4" || foodParams.get("foodLight") === "studio");
      FOOD_STUDIO = {
        servingYaw: Math.PI,
        // Present the cut bread face and the sculpted sauce drips to the game camera.
        key: {
          color: "#fff5e7",
          intensity: 252e4,
          height: 710,
          screenRight: 620,
          screenUp: 70,
          targetRight: 80,
          targetUp: 155,
          angle: 0.98,
          penumbra: 0.83,
          shadowRadius: 4.4
        },
        fill: { sky: "#fff8f2", ground: "#cfa980", intensity: 0.41 },
        rim: { color: "#fff2df", intensity: 1.08, position: [-370, 125, -480] },
        reflection: {
          room: "#615e5a",
          intensity: 0.3,
          blur: 0.09,
          // World-space emitters for the fixed game camera. Values above one provide HDR window reflections.
          panels: [
            { position: [-5.6, 6.6, 4.2], size: [7.6, 4.4], color: "#fff4e3", radiance: 4.5 },
            { position: [-3, 2.8, -6], size: [6.8, 5.2], color: "#fff8ee", radiance: 1.25 },
            { position: [5, 3.2, 5], size: [3.5, 6.2], color: "#e5efff", radiance: 0.58 }
          ]
        },
        table: { tileWidth: 370, bump: 0.49, finishTint: "#fff7ed" },
        backdrop: { color: "#cfac85", nearOffset: 160, farOffset: 2400 }
      };
      EGG_TABLE = WINDOW_LIGHT && foodParams.get("foodScene") !== "rice" && foodParams.get("toast") !== "legacy";
      BREAKFAST_SETTING = {
        pedestal: { ids: [1, 5, 8], toastScale: 0.77 },
        routeMargin: 53,
        sightPadding: 15,
        groundLaneRadius: 45,
        propGap: 25,
        saucerRadius: 68,
        wood: { honey: "#eebf78", mix: 0.43 },
        shadow: { focus: 0.81, radius: 3.8, lowRadius: 1.35, blurSamples: 6, normalBias: 0.23, bias: -14e-5 },
        depth: { near: 220, far: 1490 },
        paper: { endPad: 3, edgeOffset: 44, width: 505, curlHeight: 24 },
        servings: ["toast", "toast", "sunny", "toast", "half", "toast", "sunny", "toast", "toast"],
        sauceSpills: [0, 6],
        singleEggRadius: 59,
        padAngles: [0, -0.14, 0.12, -0.07, 0.19, -0.12],
        placementStep: 12,
        longitudinalSteps: 18,
        dishPhotos: {
          shrimpRice: { file: "shrimp-rice-platter.webp", anchorX: 0.5, front: 0.4, radius: 0.49, riserHeight: 8, riserMargin: 1.12 },
          mixingBowl: { file: "mixing-bowl.webp", anchorX: 0.49, front: 0.31, radius: 0.39 },
          omeletteSkillet: { file: "omelette-skillet.webp", anchorX: 0.6, front: 0.27, radius: 0.37, riserHeight: 14, riserMargin: 1.12 },
          // Two-end 2.5D near-view props: Seedream 5.5 transparent PNG, not GLB.
          // candidateGate:false — 这两张候选角度未过用户 gate，默认退出正式展示；
          // 文件与规格保留为 ref/QA 对照，需要时可显式打开。加载侧见 candidateGate
          // 判断；缺图时程序化工厂回退仍然成立。不新增站立台面、碰撞壳或透明桥。
          eggRiceSauce: { file: "../breakfast-narrative-b1/egg-rice-sauce-v1.png", anchorX: 0.4998, front: 0.7881, radius: 0.3799, riserHeight: 8, riserMargin: 1.12, candidateGate: false },
          meatPlate: { file: "../breakfast-narrative-b1/feast-plate-v1.png", anchorX: 0.4998, front: 0.8066, radius: 0.4502, riserHeight: 8, riserMargin: 1.12, candidateGate: false }
        },
        // tier = front/mid/back size nudge on the existing model (no replacement);
        // lift = small vertical riser offset in game units. Clearance envelopes and
        // the pad route are unchanged; offsets still resolve against the solved bounds.
        // Narrative segments along the 8-hop route, keyed to successful landing
        // currentId ranges: [0,2] opening abundant share, [3,4] big dishes thinned,
        // [5,6] sparse egg-and-rice lead, [7,8] ending simple egg-rice-sauce dish.
        // `common` props (shared rice bowl + egg plate) stay visible in every
        // segment. Segment 3 is built only from original geometry: egg white/yolk,
        // rice mound, sweet-sour sauce — no shrimp or meat plate stands in for the
        // ending egg-rice dish. No coin/wallet value or date is derived here, and
        // nothing is persisted on retry.
        narrative: { segments: 4, stages: [[0, 2], [3, 4], [5, 6], [7, 8]] },
        props: [
          // Common through all segments: the same rice bowl and egg plate. Lateral
          // offsets stay inside the existing route safe-prop frame so the common bowl
          // and plate read on camera instead of sitting off-screen at visible=true.
          { kind: "riceBowl", pad: 3, common: true, advance: 60, across: -100, width: 180, angle: 0, tier: 1, lift: 0 },
          { kind: "eggPlate", pad: 5, common: true, advance: 40, across: 100, width: 190, angle: 0, tier: 1, lift: 0 },
          // Stage 0: opening abundant share. The original legal meat-plate factory
          // (ribsPlate) stands in for the rejected photo; rice GLB and bowl stay primary.
          // `decor` marks secondary small items the shared platform focus-window option
          // may dim; current/next platforms stay clear. No new collision shell.
          { kind: "shrimpRice", pad: 2, stage: 0, advance: 70, across: 55, width: 285, angle: 0, tier: 1, lift: 0 },
          { kind: "meatPlate", pad: 2, stages: [0, 1], advance: -90, across: -55, width: 280, angle: 0, tier: 1, lift: 0 },
          { kind: "mixingBowl", pad: 1, stage: 0, advance: 40, across: 25, width: 190, angle: 0, tier: 1, lift: 0 },
          { kind: "shell", pad: 1, stage: 0, advance: 248, across: -125, width: 109, angle: 0, tilt: 0.09, tier: 1, lift: 0, decor: true },
          { kind: "sugar", pad: 0, stage: 0, advance: -97, across: -110, width: 166, angle: Math.PI / 2, tier: 1, lift: 0, decor: true },
          { kind: "omelette", pad: 0, stage: 0, advance: -30, across: 130, width: 215, angle: 0.4, tier: 1, lift: 0, decor: true },
          // Stage 2: common bowl + egg plate only. No roll or extra plate is added
          // back, so the sparse segment does not look like it grew again.
          // Stage 3: one single theme hero egg-rice-sauce dish; the second big plate
          // was removed. Common bowl/plate keep their own object identity throughout.
          { kind: "eggRiceSauce", pad: 7, stage: 3, advance: 80, across: 30, width: 270, angle: 0, tier: 1, lift: 0 }
        ]
      };
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/l2-footprints.js
  function createL2Footprints(THREE2, scene, { max = 24, groundY = 70, lift = 0.18 } = {}) {
    const group = new THREE2.Group();
    group.userData.noBatch = true;
    if (scene) scene.add(group);
    const geometry = new THREE2.SphereGeometry(1, 10, 6);
    geometry.scale(2.6, 0.12, 3.8);
    const material = new THREE2.MeshBasicMaterial({
      color: "#c3d4e2",
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2
    });
    const slots = [];
    let cursor = 0;
    for (let i = 0; i < max; i++) {
      const mesh = new THREE2.Mesh(geometry, material);
      mesh.visible = false;
      mesh.userData.noShadow = true;
      mesh.userData.noBatch = true;
      group.add(mesh);
      slots.push({ mesh, id: -1, active: false });
    }
    function activeCount() {
      let n = 0;
      for (const s of slots) if (s.active) n++;
      return n;
    }
    function noteLanding({ id, x, z, y } = {}) {
      if (id == null || !Number.isFinite(x) || !Number.isFinite(z)) return false;
      if (slots.some((s) => s.active && s.id === id)) return false;
      const slot = slots[cursor];
      cursor = (cursor + 1) % max;
      slot.active = true;
      slot.id = id;
      slot.mesh.visible = true;
      slot.mesh.position.set(x, Number.isFinite(y) ? y : groundY + lift, z);
      return true;
    }
    function reset() {
      for (const s of slots) {
        s.active = false;
        s.id = -1;
        s.mesh.visible = false;
      }
      cursor = 0;
    }
    function update(_time) {
    }
    function dispose() {
      if (scene) scene.remove(group);
      geometry.dispose();
      material.dispose();
    }
    return {
      group,
      noteLanding,
      reset,
      update,
      dispose,
      get count() {
        return activeCount();
      },
      get capacity() {
        return max;
      }
    };
  }
  var init_l2_footprints = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/l2-footprints.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/world-antarctic.js
  var world_antarctic_exports = {};
  __export(world_antarctic_exports, {
    createAntarcticKit: () => createAntarcticKit
  });
  function createAntarcticKit(THREE2, renderer, scene, { reflectionInterval = () => 3 } = {}) {
    const geometries = /* @__PURE__ */ new Map(), materials = /* @__PURE__ */ new Set(), textures = [], solidIce = /* @__PURE__ */ new Set();
    const L2_PBR_SLOT = "./materials/l2-ice-snow/";
    const L2_PBR_FILES = { albedo: "l2-ice-snow-albedo-512.png", rough: "l2-ice-snow-rough-512.png", normal: "l2-ice-snow-normal-512.png" };
    const L2_PBR_WORLD_SCALE = 90;
    let pbrSet = null, pbrPrepare = null, pbrError = null;
    const pbrBound = /* @__PURE__ */ new Map();
    let landingSolids = [];
    const MARGIN = 8, NUDGE = 28, MAX_NUDGE = 12;
    let routePads = [], padBoxes = [], routeSig = "", decorChunks = /* @__PURE__ */ new Set();
    const _gMin = new THREE2.Vector3(), _gMax = new THREE2.Vector3();
    const clock = { value: 0 };
    const random = (a, b = 0) => {
      const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };
    const geometry = (key, build) => {
      if (!geometries.has(key)) geometries.set(key, build());
      return geometries.get(key);
    };
    const physical = (options) => {
      const m = new THREE2.MeshPhysicalMaterial(options);
      materials.add(m);
      return m;
    };
    const positionVertex = `
    vec4 antPosition=vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      antPosition=instanceMatrix*antPosition;
    #endif
    vAntWorld=(modelMatrix*antPosition).xyz;
  `;
    const noise = `
    float antHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    float antNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(mix(antHash(i),antHash(i+vec3(1,0,0)),f.x),mix(antHash(i+vec3(0,1,0)),antHash(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(antHash(i+vec3(0,0,1)),antHash(i+vec3(1,0,1)),f.x),mix(antHash(i+vec3(0,1,1)),antHash(i+vec3(1,1,1)),f.x),f.y),f.z);
    }
  `;
    function shadeWorld(material, fragment, key, normalDetail = "") {
      material.onBeforeCompile = (shader) => {
        shader.vertexShader = "varying vec3 vAntWorld; varying float vIceDepth;\n" + shader.vertexShader;
        shader.vertexShader = shader.vertexShader.replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\n" + positionVertex + "\nvIceDepth=uv.y;");
        shader.fragmentShader = "varying vec3 vAntWorld; varying float vIceDepth;\n" + noise + shader.fragmentShader;
        shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n" + fragment);
        if (normalDetail) shader.fragmentShader = shader.fragmentShader.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + normalDetail);
      };
      material.customProgramCacheKey = () => key;
    }
    function granularNormal(scale, strength) {
      return `
    float microHeight=antNoise(vAntWorld*${scale.toFixed(2)});
    vec3 microDx=mat3(viewMatrix)*dFdx(vAntWorld);
    vec3 microDy=mat3(viewMatrix)*dFdy(vAntWorld);
    vec3 microR1=cross(microDy,normal);
    vec3 microR2=cross(normal,microDx);
    float microDet=dot(microDx,microR1);
    normal=normalize(abs(microDet)*normal-sign(microDet)*(dFdx(microHeight)*microR1+dFdy(microHeight)*microR2)*${strength.toFixed(3)});
  `;
    }
    function patchPbrCompile(material, rec) {
      const prev = material.onBeforeCompile.bind(material);
      const cacheKey = material.customProgramCacheKey.bind(material)();
      const scale = L2_PBR_WORLD_SCALE.toFixed(1);
      material.onBeforeCompile = (shader) => {
        prev(shader);
        const uv = `vec2 pbrUv=vAntWorld.xz/${scale};`;
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <map_fragment>",
          `#ifdef USE_MAP
	${uv}
	diffuseColor*=texture2D(map,pbrUv);
#endif`
        );
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <roughnessmap_fragment>",
          `float roughnessFactor=roughness;
#ifdef USE_ROUGHNESSMAP
	vec2 pbrRuv=vAntWorld.xz/${scale};
	roughnessFactor*=texture2D(roughnessMap,pbrRuv).g;
#endif`
        );
        shader.fragmentShader = shader.fragmentShader.replace(
          "texture2D( normalMap, vNormalMapUv )",
          `(texture2D(normalMap,vec2(vAntWorld.xz/${scale})))`
        );
      };
      material.customProgramCacheKey = () => cacheKey + ":l2pbr:" + rec.role;
    }
    function applyPbr(material) {
      const rec = pbrBound.get(material);
      if (!rec || !pbrSet) return;
      material.map = pbrSet.albedo;
      material.roughnessMap = pbrSet.rough;
      material.normalMap = pbrSet.normal;
      material.color.set(rec.role === "snow" ? "#ffffff" : "#eef7fb");
      material.roughness = 1;
      if (material.normalScale) material.normalScale.set(rec.normalScale, rec.normalScale);
      if (!rec.patched) {
        patchPbrCompile(material, rec);
        rec.patched = true;
      }
      material.needsUpdate = true;
    }
    function registerPbr(material, role, normalScale = 0.3) {
      pbrBound.set(material, {
        role,
        normalScale,
        original: {
          map: material.map,
          roughnessMap: material.roughnessMap,
          normalMap: material.normalMap,
          color: material.color && material.color.getHex ? material.color.getHex() : material.color,
          roughness: material.roughness
        }
      });
      if (pbrSet) applyPbr(material);
    }
    function prepareL2Pbr() {
      if (pbrPrepare) return pbrPrepare;
      const loader = new THREE2.TextureLoader();
      const entries = Object.entries(L2_PBR_FILES).map(([kind, file]) => loader.loadAsync(host.resource(L2_PBR_SLOT + file)).then((tex) => {
        tex.colorSpace = kind === "albedo" ? THREE2.SRGBColorSpace : THREE2.NoColorSpace;
        tex.wrapS = tex.wrapT = THREE2.RepeatWrapping;
        tex.anisotropy = 4;
        tex.needsUpdate = true;
        return [kind, tex];
      }));
      pbrPrepare = Promise.allSettled(entries).then((results) => {
        const bad = results.find((r) => r.status === "rejected");
        if (bad) {
          results.forEach((r) => {
            if (r.status === "fulfilled") r.value[1].dispose();
          });
          pbrError = bad.reason;
          pbrPrepare = null;
          throw bad.reason;
        }
        const set = {};
        for (const r of results) {
          const [k, tex] = r.value;
          set[k] = tex;
          textures.push(tex);
        }
        pbrSet = set;
        for (const m of pbrBound.keys()) applyPbr(m);
        return set;
      }).catch((err) => {
        pbrError = err;
        pbrPrepare = null;
        throw err;
      });
      return pbrPrepare;
    }
    const snow = physical({ color: "#f4f8ff", roughness: 0.88, metalness: 0, envMapIntensity: 0.28 });
    shadeWorld(snow, `
    float grain=antNoise(vAntWorld*vec3(3.1,5.7,3.1));
    float drift=antNoise(vAntWorld*.022);
    float sparkle=smoothstep(.79,.96,grain)*.025;
    diffuseColor.rgb*=.955+.045*grain;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.84,.95),.10*(1.0-drift));
    diffuseColor.rgb+=vec3(sparkle);
  `, "antarctic-snow-v2", granularNormal(3.4, 0.045));
    registerPbr(snow, "snow", 0.3);
    const ice = physical({ color: "#7ad3e8", roughness: 0.36, metalness: 0, ior: 1.31, clearcoat: 0.42, clearcoatRoughness: 0.22, envMapIntensity: 0.48 });
    shadeWorld(ice, `
    float broad=antNoise(vAntWorld*vec3(.024,.032,.024));
    float crystal=antNoise(vec3(vAntWorld.x*.095,vIceDepth*1.4,vAntWorld.z*.095));
    float fine=antNoise(vAntWorld*vec3(.36,.6,.36));
    float layer=clamp(vIceDepth+(broad-.5)*.08,0.0,1.0);
    vec3 blue=mix(vec3(.018,.15,.32),vec3(.13,.56,.75),smoothstep(.04,.64,layer));
    blue=mix(blue,vec3(.74,.92,.98),smoothstep(.74,1.0,layer));
    blue=mix(blue,vec3(.68,.90,.96),smoothstep(.68,.92,crystal)*.14);
    diffuseColor.rgb=blue*(.96+.04*fine);
  `, "antarctic-blue-ice-v4", granularNormal(1.2, 0.015));
    registerPbr(ice, "ice", 0.28);
    const landingSnow = physical({ color: "#fbffff", roughness: 0.82, metalness: 0, envMapIntensity: 0.44 });
    shadeWorld(landingSnow, `
    float grain=antNoise(vAntWorld*vec3(3.2,5.8,3.2));
    float drift=antNoise(vAntWorld*.025);
    diffuseColor.rgb*=.96+.04*grain;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.87,.97),.075*(1.0-drift));
  `, "antarctic-landing-snow-v2", granularNormal(3.5, 0.04));
    const landingIce = physical({ color: "#68d4e8", roughness: 0.32, metalness: 0, ior: 1.31, clearcoat: 0.52, clearcoatRoughness: 0.2, envMapIntensity: 0.55 });
    shadeWorld(landingIce, `
    float depth=antNoise(vAntWorld*vec3(.024,.018,.024));
    float crystal=antNoise(vec3(vAntWorld.x*.085,vIceDepth*1.3,vAntWorld.z*.085));
    float gleam=antNoise(vAntWorld*vec3(.22,.16,.22));
    float layer=clamp(vIceDepth+(depth-.5)*.05,0.0,1.0);
    vec3 iceCol=mix(vec3(.022,.18,.36),vec3(.12,.58,.76),smoothstep(.02,.62,layer));
    iceCol=mix(iceCol,vec3(.72,.93,.98),smoothstep(.72,1.0,layer));
    iceCol=mix(iceCol,vec3(.64,.90,.96),smoothstep(.65,.9,crystal)*.14);
    iceCol+=vec3(.06,.11,.14)*smoothstep(.76,.96,gleam);
    diffuseColor.rgb=iceCol;
  `, "antarctic-playable-ice-v4", granularNormal(1.1, 0.014));
    const landingEdge = physical({ color: "#c4f7fa", roughness: 0.3, clearcoat: 0.5, envMapIntensity: 0.45 });
    const exposedIce = physical({ color: "#64afc6", roughness: 0.43, metalness: 0, ior: 1.31, clearcoat: 0.25, envMapIntensity: 0.34 });
    shadeWorld(exposedIce, `
    float frost=antNoise(vAntWorld*.14);
    float stria=antNoise(vec3(vAntWorld.x*.16,vIceDepth*4.0,vAntWorld.z*.16));
    float bloom=smoothstep(.62,.85,frost)*.14;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.90,.95),bloom);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.95,.98),smoothstep(.0,.12,abs(stria-.5))*.08);
  `, "antarctic-exposed-ice-v2", granularNormal(1.4, 0.012));
    const submerged = physical({ color: "#3889ac", roughness: 0.25, metalness: 0.06, clearcoat: 0.6, envMapIntensity: 0.45 });
    const rock = physical({ color: "#4f606d", roughness: 0.96 });
    shadeWorld(rock, `diffuseColor.rgb*=.75+.35*antNoise(vAntWorld*.045)+.08*antNoise(vAntWorld*.3);`, "antarctic-rock-v1");
    function shape(w, d, variant = 0, circle = false, organic = false) {
      const s = new THREE2.Shape();
      if (organic) {
        const contour = [[-0.42, -0.47], [-0.15, -0.5], [0.07, -0.4], [0.35, -0.46], [0.49, -0.23], [0.43, 0.07], [0.49, 0.31], [0.24, 0.47], [-0.07, 0.42], [-0.35, 0.49], [-0.48, 0.21], [-0.4, -0.04], [-0.49, -0.27]];
        const points = contour.map(([x, z], i) => new THREE2.Vector2((x + (random(i, variant + 17) - 0.5) * 0.07) * w, (z + (random(i + 13, variant + 7) - 0.5) * 0.07) * d));
        const first = points[0], last = points[points.length - 1];
        s.moveTo((last.x + first.x) / 2, (last.y + first.y) / 2);
        for (let i = 0; i < points.length; i++) {
          const p = points[i], next = points[(i + 1) % points.length];
          s.quadraticCurveTo(p.x, p.y, (p.x + next.x) / 2, (p.y + next.y) / 2);
        }
      } else if (circle) {
        const count = 32;
        for (let i = 0; i <= count; i++) {
          const a = i / count * Math.PI * 2, r = 1 + 0.025 * Math.sin(a * 5 + variant) + 0.015 * Math.cos(a * 7);
          const x = Math.cos(a) * w * 0.5 * r, z = Math.sin(a) * d * 0.5 * r;
          if (i) s.lineTo(x, z);
          else s.moveTo(x, z);
        }
      } else {
        const r = 5, x = -w * 0.5, z = -d * 0.5;
        s.moveTo(x + r, z);
        s.lineTo(x + w * 0.42, z + 0.9);
        s.lineTo(x + w - r, z);
        s.quadraticCurveTo(x + w, z, x + w, z + r);
        s.lineTo(x + w - 1, z + d * 0.44);
        s.lineTo(x + w, z + d - r);
        s.quadraticCurveTo(x + w, z + d, x + w - r, z + d);
        s.lineTo(x + w * 0.43, z + d - 1.5);
        s.lineTo(x + r, z + d);
        s.quadraticCurveTo(x, z + d, x, z + d - r);
        s.lineTo(x + 0.8, z + d * 0.34);
        s.lineTo(x, z + r);
        s.quadraticCurveTo(x, z, x + r, z);
      }
      s.closePath();
      return s;
    }
    function slab(w, d, depth, bevel = 3, variant = 0, circle = false, isSnow = false, organic = false) {
      const key = [w, d, depth, bevel, variant, circle, isSnow, organic].join(":");
      return geometry(key, () => {
        const g = new THREE2.ExtrudeGeometry(shape(w - 2 * bevel, d - 2 * bevel, variant, circle, organic), { depth: depth - 2 * bevel, bevelEnabled: true, bevelSegments: 3, bevelSize: bevel, bevelThickness: bevel, steps: 1, curveSegments: organic ? 4 : 8 });
        g.rotateX(-Math.PI / 2);
        g.translate(0, -depth + bevel, 0);
        const p = g.attributes.position, uv = g.attributes.uv;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
          const n = Math.sin(x * 0.12 + variant) * Math.cos(z * 0.09 - variant);
          if (isSnow) {
            p.setY(i, y - (0.5 + 0.5 * n) * (organic ? 2.6 : 0.8));
          } else if (y < -3 && y > -depth + 3) {
            p.setX(i, x + n * 0.6);
            p.setZ(i, z + Math.sin(y * 0.11 + x * 0.05) * 0.7);
          }
          uv.setY(i, Math.max(0, Math.min(1, (y + depth) / depth)));
        }
        g.computeVertexNormals();
        return g;
      });
    }
    function mesh(parent, g, m, x = 0, y = 0, z = 0) {
      const o = new THREE2.Mesh(g, m);
      o.position.set(x, y, z);
      o.castShadow = true;
      o.receiveShadow = true;
      parent.add(o);
      return o;
    }
    function tile(parent, x, z, w, d, top, depth, variant = 0, circle = false) {
      mesh(parent, slab(w - 2, d - 2, depth, 3, variant, circle, false, true), ice, x, top - 6, z);
      mesh(parent, slab(w + 2, d + 2, 13, 4, variant, circle, true, true), snow, x, top, z);
      parent.updateWorldMatrix(true, false);
      const bounds = new THREE2.Box3(new THREE2.Vector3(x - w * 0.5 - 4, top - depth - 7, z - d * 0.5 - 4), new THREE2.Vector3(x + w * 0.5 + 4, top + 1, z + d * 0.5 + 4)).applyMatrix4(parent.matrixWorld);
      let owner = parent;
      while (owner.parent && owner.parent !== scene) owner = owner.parent;
      solidIce.add({ owner, bounds });
    }
    const foam = new THREE2.MeshBasicMaterial({ color: "#e9fbff", transparent: true, opacity: 0.54, depthWrite: false, side: THREE2.DoubleSide });
    materials.add(foam);
    foam.onBeforeCompile = (shader) => {
      shader.uniforms.antTime = clock;
      shader.vertexShader = "varying vec3 vAntWorld; varying vec2 vFoamUv;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\n" + positionVertex + "\nvFoamUv=uv;");
      shader.fragmentShader = "varying vec3 vAntWorld; varying vec2 vFoamUv; uniform float antTime;\n" + noise + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      float angle=vFoamUv.x*6.28318;
      float surfaceNoise=antNoise(vAntWorld*vec3(.12,.3,.12)+vec3(0.0,antTime*.018,0.0));
      float broken=.52+.48*sin(angle*7.0+sin(angle*17.0+antTime*.32)+surfaceNoise*2.4);
      float ripple=cos(vFoamUv.y*5.1+sin(angle*9.0+antTime*.35)*.38+surfaceNoise*.62);
      float line=pow(max(0.0,.5+.5*ripple),13.0);
      float fleck=pow(max(0.0,cos(angle*31.0+surfaceNoise*8.0)),18.0);
      diffuseColor.a*=max(line*.82,fleck*.38)*smoothstep(.08,.39,broken)*(1.0-vFoamUv.y*.63);
    `);
    };
    foam.customProgramCacheKey = () => "antarctic-shore-wash-v1";
    function wash(parent, w, d, x, z, variant = 0, circle = false, organic = true) {
      const g = geometry("wash:" + w + ":" + d + ":" + variant + ":" + circle + ":" + organic, () => {
        const points = shape(w, d, variant, circle, organic).getSpacedPoints(100), positions = [], uv = [], indices = [];
        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          for (let j = 0; j < 2; j++) {
            const radial = 1 + (j ? 10 : 1) / Math.min(w, d) * 2;
            positions.push(p.x * radial, 0, -p.y * radial);
            uv.push(i / (points.length - 1), j);
          }
          if (i) {
            const a = i * 2;
            indices.push(a - 2, a - 1, a, a, a - 1, a + 1);
          }
        }
        const g2 = new THREE2.BufferGeometry();
        g2.setAttribute("position", new THREE2.Float32BufferAttribute(positions, 3));
        g2.setAttribute("uv", new THREE2.Float32BufferAttribute(uv, 2));
        g2.setIndex(indices);
        g2.computeVertexNormals();
        return g2;
      });
      const m = mesh(parent, g, foam, x, -39.3, z);
      m.castShadow = false;
      m.userData.noShadow = true;
      m.renderOrder = 2;
      return m;
    }
    function mountain(seed) {
      return geometry("mountain:" + seed, () => {
        const n = 44, g = new THREE2.PlaneGeometry(2, 2, n, n);
        g.rotateX(-Math.PI / 2);
        const p = g.attributes.position, colors = [];
        const white = new THREE2.Color("#eef7ff"), stone = new THREE2.Color("#546576"), c = new THREE2.Color();
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), z = p.getZ(i), edge = Math.max(0, 1 - Math.abs(x) ** 1.5) * Math.max(0, 1 - Math.abs(z) ** 1.5);
          const ridge = 0.57 + 0.2 * Math.cos(x * 7 + z * 5 + seed) + 0.12 * Math.sin(x * 13 - z * 9) + 0.06 * Math.cos(x * 27 + z * 18);
          const y = edge * ridge;
          p.setY(i, y);
          const exposure = Math.sin(x * 13 + z * 8 + seed) * Math.sin(x * 6 - z * 14);
          c.copy(white).lerp(stone, Math.max(0, exposure - 0.15) * 0.9 * Math.min(1, y * 3));
          colors.push(c.r, c.g, c.b);
        }
        g.setAttribute("color", new THREE2.Float32BufferAttribute(colors, 3));
        g.computeVertexNormals();
        return g;
      });
    }
    const mountainMaterial = physical({ vertexColors: true, roughness: 0.94 });
    const orcas = /* @__PURE__ */ new Set();
    const orcaBlack = physical({ color: "#08121d", roughness: 0.29, clearcoat: 0.8, clearcoatRoughness: 0.23, envMapIntensity: 0.7 });
    const orcaBody = physical({ color: "#08121d", roughness: 0.3, clearcoat: 0.75, clearcoatRoughness: 0.22, envMapIntensity: 0.7 });
    orcaBody.onBeforeCompile = (shader) => {
      shader.vertexShader = "varying vec2 vOrcaUv;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvOrcaUv=uv;");
      shader.fragmentShader = "varying vec2 vOrcaUv;\n" + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      float side=sin(vOrcaUv.x*6.2831853);
      float chin=-.42+.29*exp(-pow((vOrcaUv.y-.19)/.2,2.0));
      float belly=1.0-smoothstep(chin-.035,chin+.035,side);
      vec2 eyeMark=vec2((vOrcaUv.y-.34)/.095,(side-.43)/.25);
      float eyePatch=(1.0-smoothstep(.78,1.0,dot(eyeMark,eyeMark)))*(1.0-smoothstep(.60,.84,side));
      float saddle=exp(-pow((vOrcaUv.y-.64)/.11,2.0))*smoothstep(.74,.96,side)*.13;
      // Pale edge band just inside the belly boundary keeps the silhouette legible
      // through the transparent water. Geometry, depth envelope and position are
      // unchanged; this is a contrast/edge readability tweak only.
      float edge=smoothstep(.0,.12,belly)*(1.0-smoothstep(.12,.34,belly));
      vec3 back=vec3(.007,.014,.023)+saddle;
      vec3 bellyCol=vec3(.86,.91,.94);
      diffuseColor.rgb=mix(back,bellyCol,max(belly,eyePatch));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.46,.54),edge*.22);
    `);
    };
    orcaBody.customProgramCacheKey = () => "antarctic-orca-markings-v2";
    const orcaEye = physical({ color: "#01060b", roughness: 0.1, clearcoat: 1 });
    const orcaGlint = physical({ color: "#e7f5ff", roughness: 0.1, emissive: "#c3e2ee", emissiveIntensity: 0.1 });
    const orcaBodyGeometry = geometry("orca-body", () => {
      const profiles = [[0.2, 0.2, -69], [13, 13, -65], [22, 19, -52], [25, 23, -30], [24, 22, -7], [18, 17, 18], [10, 9, 39], [4.5, 4, 56], [0.4, 0.4, 61]];
      const profile = new THREE2.CatmullRomCurve3(profiles.map((p) => new THREE2.Vector3(...p)), false, "centripetal");
      const positions = [], uvs = [], indices = [], rings = 44, sides = 48;
      for (let j = 0; j <= rings; j++) {
        const p = profile.getPoint(j / rings);
        for (let i = 0; i <= sides; i++) {
          const a = i / sides * Math.PI * 2;
          positions.push(Math.cos(a) * Math.max(0.1, p.x), Math.sin(a) * Math.max(0.1, p.y) + Math.max(0, p.z) * 0.025, p.z);
          uvs.push(i / sides, j / rings);
          if (j && i) {
            const b = j * (sides + 1) + i - 1, a0 = b - sides - 1;
            indices.push(a0, a0 + 1, b, a0 + 1, b + 1, b);
          }
        }
      }
      const g = new THREE2.BufferGeometry();
      g.setAttribute("position", new THREE2.Float32BufferAttribute(positions, 3));
      g.setAttribute("uv", new THREE2.Float32BufferAttribute(uvs, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      return g;
    });
    function finGeometry(key, points, depth, vertical = false) {
      return geometry(key, () => {
        const s = new THREE2.Shape(), p = points[0];
        s.moveTo(p[0], p[1]);
        for (let i = 1; i < points.length; i += 3) {
          const [a, b, c] = points.slice(i, i + 3);
          s.bezierCurveTo(a[0], a[1], b[0], b[1], c[0], c[1]);
        }
        s.closePath();
        const g = new THREE2.ExtrudeGeometry(s, { depth, steps: 1, curveSegments: 10, bevelEnabled: true, bevelSize: 0.8, bevelThickness: 0.7, bevelSegments: 2 });
        const position = g.attributes.position;
        for (let i = 0; i < position.count; i++) {
          const x = position.getX(i), y = position.getY(i), z = position.getZ(i) - depth * 0.5;
          if (vertical) position.setXYZ(i, -z, y, x);
          else position.setXYZ(i, x, -z, y);
        }
        g.computeVertexNormals();
        return g;
      });
    }
    const dorsal = finGeometry("orca-dorsal", [[-13, 0], [-8, 17], [3, 43], [13, 47], [20, 45], [11, 26], [15, 15], [19, 4], [24, 1], [25, 0]], 3.5, true);
    const pectoral = finGeometry("orca-pectoral", [[0, -8], [11, -7], [29, 7], [30, 18], [27, 28], [16, 20], [7, 13], [1, 8], [-2, 0], [0, -8]], 2.6);
    const fluke = finGeometry("orca-fluke", [[0, -6], [-12, -11], [-28, -4], [-31, 8], [-30, 14], [-18, 12], [-6, 7], [-3, 8], [-1, 9], [0, 9], [1, 9], [3, 8], [6, 7], [18, 12], [30, 14], [31, 8], [28, -4], [12, -11], [0, -6]], 2.6);
    const eyeGeometry = geometry("orca-eye", () => new THREE2.SphereGeometry(1, 12, 8));
    function addOrca(parent, x, z, scale, phase) {
      const root = new THREE2.Group();
      root.userData.noBatch = true;
      root.userData.antarcticOrca = true;
      root.scale.setScalar(scale);
      parent.add(root);
      mesh(root, orcaBodyGeometry, orcaBody);
      mesh(root, dorsal, orcaBlack, 0, 18, -1);
      const tail = mesh(root, fluke, orcaBlack, 0, 2, 57);
      const fins = [];
      for (const side of [-1, 1]) {
        const fin = mesh(root, pectoral, orcaBlack, side * 19, -9, -20);
        fin.scale.x = side;
        fin.rotation.z = side * -0.13;
        fins.push(fin);
        const eye = mesh(root, eyeGeometry, orcaEye, side * 21.4, 6.9, -51);
        eye.scale.set(1.4, 1.6, 1.4);
        const glint = mesh(root, eyeGeometry, orcaGlint, side * 22.1, 7.5, -51.6);
        glint.scale.setScalar(0.43);
      }
      orcas.add({ root, tail, fins, x, z, phase, scale, topExtent: 70 * scale + 5, pathExtent: 82 * scale + 40 });
    }
    function updateOrcas(time) {
      for (const solid of solidIce) if (solid.owner.parent !== scene) solidIce.delete(solid);
      for (const rig of orcas) {
        if (!rig.root.parent?.parent) {
          orcas.delete(rig);
          continue;
        }
        const t = time * 0.095 + Math.PI, dx = Math.sin(t) * 29, dz = Math.cos(t) * 37;
        let depth = -40 - 16 - rig.topExtent;
        const clearance = (bounds) => {
          if (bounds.max.x < rig.x - rig.pathExtent || bounds.min.x > rig.x + rig.pathExtent || bounds.max.z < rig.z - rig.pathExtent || bounds.min.z > rig.z + rig.pathExtent) return;
          depth = Math.min(depth, bounds.min.y - 16 - rig.topExtent);
        };
        for (const solid of solidIce) clearance(solid.bounds);
        for (const bounds of landingSolids) clearance(bounds);
        rig.root.position.set(rig.x + dx, depth, rig.z + dz);
        rig.root.rotation.set(0, Math.atan2(-Math.cos(t) * 29, Math.sin(t) * 37), 0);
        rig.tail.rotation.x = Math.sin(time * 2.2 + rig.phase) * 0.19;
        rig.fins.forEach((fin, i) => fin.rotation.z = (i ? 1 : -1) * (-0.13 + Math.sin(time * 1.5 + rig.phase) * 0.06));
      }
    }
    function routeSignature(pads) {
      return pads.map((p) => `${p.x.toFixed(1)},${p.z.toFixed(1)},${p.r | 0}`).join(";");
    }
    function applyRoute(pads) {
      routePads = pads || [];
      const sig = routeSignature(routePads);
      if (sig === routeSig) return;
      routeSig = sig;
      padBoxes = routePads.map((p) => ({
        minX: p.x - p.r - MARGIN,
        maxX: p.x + p.r + MARGIN,
        minZ: p.z - p.r - MARGIN,
        maxZ: p.z + p.r + MARGIN,
        minY: -275,
        maxY: 365
      }));
      for (const chunk of decorChunks) {
        if (!chunk.parent) continue;
        chunk.traverse((n) => {
          if (n.userData.iceDecor) n.userData.resolved = false;
        });
      }
    }
    function setRoute(platforms) {
      applyRoute((platforms || []).map((p) => ({ x: p.baseZ ?? p.z, z: p.baseX ?? p.x, r: p.r })));
    }
    function decorateGroup(g, side) {
      const box = new THREE2.Box3();
      g.traverse((o) => {
        if (!o.isMesh || !o.geometry) return;
        if (o.geometry.boundingBox === null) o.geometry.computeBoundingBox();
        const b = o.geometry.boundingBox.clone();
        b.min.add(o.position);
        b.max.add(o.position);
        box.union(b);
      });
      g.userData.iceDecor = true;
      g.userData.clearSide = side;
      g.userData.localBox = box;
      g.userData.resolved = false;
      return g;
    }
    function clearDecor() {
      if (!routePads.length) return;
      for (const chunk of decorChunks) {
        if (!chunk.parent) {
          decorChunks.delete(chunk);
          continue;
        }
        chunk.traverse((node) => {
          if (!node.userData.iceDecor || node.userData.resolved) return;
          const side = node.userData.clearSide || 1;
          const local = node.userData.localBox;
          for (let step = 0; step <= MAX_NUDGE; step++) {
            _gMin.set(local.min.x + node.position.x, local.min.y + node.position.y, local.min.z + node.position.z);
            _gMax.set(local.max.x + node.position.x, local.max.y + node.position.y, local.max.z + node.position.z);
            let blocked = false;
            for (const pb of padBoxes) {
              if (_gMax.x > pb.minX && _gMin.x < pb.maxX && _gMax.z > pb.minZ && _gMin.z < pb.maxZ && _gMax.y > pb.minY && _gMin.y < pb.maxY) {
                blocked = true;
                break;
              }
            }
            if (!blocked) {
              node.userData.resolved = true;
              return;
            }
            if (step === MAX_NUDGE) {
              node.removeFromParent();
              node.userData.resolved = true;
              return;
            }
            node.position.x += side * NUDGE;
            node.position.z -= side * NUDGE;
          }
        });
      }
    }
    function populate(parent, index, place) {
      decorChunks.add(parent);
      if (index % 2 === 0) {
        const [ax, az] = place(-65, 150), [bx, bz] = place(65, 200);
        addOrca(parent, ax, az, 1.04, 0);
        addOrca(parent, bx, bz, 0.77, 0.85);
      }
      for (const side of [-1, 1]) {
        const [x, z] = place(side * (262 + 26 * Math.sin(index * 1.71 + side)), 0), bank = new THREE2.Group();
        bank.position.set(x, 0, z);
        parent.add(bank);
        for (let row = 0; row < 5; row++) for (let col = 0; col < 2; col++) {
          const inward = side < 0 ? 1 : -1, tx = (col - 0.5) * 140, tz = (row - 2) * 114;
          const inner = col === (side > 0 ? 0 : 1), step = inner ? 0 : 22;
          if (inner && ((row + index + 7) % 5 === 2 || (row + index + 7) % 5 === 4)) continue;
          const variation = ((index + row) % 3 + 3) % 3, top = 15 + step + random(index + row, col) * 7;
          const stagger = inner ? inward * (12 + random(row + index, side) * 31) : 0;
          tile(bank, tx + stagger, tz, 139, 113, top, 100 + step, variation);
          if (inner) {
            if ((row + index) % 3 === 0) {
              tile(bank, tx + stagger + inward * 91, tz + 9, 46, 76, -19, 48, variation);
              wash(bank, 46, 76, tx + stagger + inward * 91, tz + 9, variation);
            }
            wash(bank, 139, 113, tx + stagger, tz, variation);
          }
          if (!inner && row === 2 && index % 2 === 0) tile(bank, tx, tz, 122, 100, top + 58, 60, variation);
        }
        decorateGroup(bank, side);
        const [mx, mz] = place(side * 620, 540);
        const peak = mesh(parent, mountain(((index + side) % 3 + 3) % 3), mountainMaterial, mx, -43, mz);
        peak.scale.set(410, 480 + random(index, side) * 180, 370);
        peak.rotation.y = index * 0.43;
        const [fx, fz] = place(side * 430, 630), cliff = new THREE2.Group();
        cliff.position.set(fx, 0, fz);
        parent.add(cliff);
        for (let i = 0; i < 4; i++) tile(cliff, (i - 1.5) * 92, 0, 91, 150, 105 + random(index, i) * 25, 175, i % 3);
      }
      if (index % 3 === 1) {
        const [x, z] = place(-250, 90), g = new THREE2.Group();
        g.position.set(x, 0, z);
        parent.add(g);
        tile(g, -68, 0, 58, 104, 83, 145, 1);
        tile(g, 68, 0, 58, 104, 83, 145, 2);
        tile(g, 0, 0, 188, 106, 115, 41, 0);
        decorateGroup(g, -1);
      }
    }
    let lastColonyRoot = null;
    function addColonyShelf(parent, x, z, side) {
      const canonical = side !== void 0 ? side : Math.sign(x - z) || 1;
      const g = new THREE2.Group();
      g.position.set(x, 0, z);
      parent.add(g);
      tile(g, 0, 0, 117, 91, 19, 91, 1);
      wash(g, 117, 91, 0, 0, 1);
      decorateGroup(g, canonical);
      lastColonyRoot = g;
      return 19;
    }
    function getColonyRoot() {
      return lastColonyRoot;
    }
    function createLanding(shapeName, iceType) {
      const g = new THREE2.Group(), circle = shapeName === "circle", thin = iceType === "thin";
      mesh(g, slab(98, 98, thin ? 96 : 118, 3, 2, circle), landingIce, 0, -6, 0);
      mesh(g, slab(100, 100, thin ? 4 : 11, thin ? 1.3 : 3.5, 2, circle, !thin), thin ? exposedIce : landingSnow);
      mesh(g, slab(100, 100, 3, 1, 2, circle), thin ? landingIce : landingEdge, 0, thin ? -3 : -8, 0);
      mesh(g, slab(96, 96, 17, 2, 0, circle), submerged, 0, thin ? -83 : -95, 0);
      return g;
    }
    const target = new THREE2.WebGLRenderTarget(384, 576, { type: THREE2.HalfFloatType, depthBuffer: true });
    let breachPulse = 0, escortPair = null;
    const penguinTex = host.bakedTexture(THREE2, "sprite-penguin-escort.webp");
    penguinTex.colorSpace = THREE2.SRGBColorSpace;
    textures.push(penguinTex);
    const penguinBilMat = new THREE2.MeshBasicMaterial({ map: penguinTex, alphaTest: 0.45, side: THREE2.DoubleSide });
    materials.add(penguinBilMat);
    function isPadClear(wx, wz, margin) {
      for (const pb of padBoxes) {
        if (wx + margin > pb.minX && wx - margin < pb.maxX && wz + margin > pb.minZ && wz - margin < pb.maxZ) return false;
      }
      return true;
    }
    const mirrorCamera = new THREE2.PerspectiveCamera(), textureMatrix = new THREE2.Matrix4();
    const clipPlane = new THREE2.Plane(new THREE2.Vector3(0, 1, 0), 39.8);
    const direction = new THREE2.Vector3(), targetPoint = new THREE2.Vector3(), worldUp = new THREE2.Vector3();
    const waterMaterial = physical({ color: "#11608c", roughness: 0.25, metalness: 0, ior: 1.333, clearcoat: 0.28, clearcoatRoughness: 0.24, envMapIntensity: 0.12, transparent: true, opacity: 0.68, depthWrite: false });
    waterMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.antTime = clock;
      shader.uniforms.antReflection = { value: target.texture };
      shader.uniforms.antTextureMatrix = { value: textureMatrix };
      shader.vertexShader = "varying vec3 vAntWorld;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\n" + positionVertex);
      shader.fragmentShader = "varying vec3 vAntWorld; uniform float antTime; uniform sampler2D antReflection; uniform mat4 antTextureMatrix;\n" + noise + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
      vec2 wp=vAntWorld.xz;
      float swell=antNoise(vec3(wp*.022,antTime*.14));
      vec2 warp=wp+vec2(swell*18.0,-swell*14.0);
      float waveA=sin(dot(warp,vec2(.052,.019))+antTime*.68);
      float waveB=sin(dot(warp,vec2(-.027,.061))-antTime*.54);
      float waveC=sin(dot(warp,vec2(.089,-.067))+antTime*.85);
      float waveD=sin(dot(warp,vec2(-.114,-.043))+antTime*.46);
      vec3 rippleNormal=normalize(vec3((waveA*.028+waveB*.024+waveC*.014+waveD*.009),1.0,(waveA*.019-waveB*.029+waveC*.011-waveD*.012)));
      normal=normalize((viewMatrix*vec4(rippleNormal,0.0)).xyz);
    `);
      shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      float depthPattern=antNoise(vAntWorld*.004);
      diffuseColor.rgb=mix(vec3(.018,.11,.24),vec3(.045,.31,.46),depthPattern*.72);
    `);
      shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      vec4 mirrorCoord=antTextureMatrix*vec4(vAntWorld,1.0);
      vec2 mirrorUv=mirrorCoord.xy/mirrorCoord.w;
      mirrorUv+=vec2(waveA*.0022+waveB*.0016,waveB*.0014+waveC*.0006);
      vec3 reflected=texture2D(antReflection,clamp(mirrorUv,vec2(.002),vec2(.998))).rgb;
      vec3 eye=normalize(cameraPosition-vAntWorld);
      float fresnel=.07+.4*pow(1.0-max(0.0,dot(eye,rippleNormal)),3.0);
      outgoingLight=mix(outgoingLight*.48,reflected*vec3(.55,.72,.85),fresnel);
      float sparkNoise=antNoise(vec3(warp*.09,antTime*.35))*antNoise(vec3(wp*.18+4.2,-antTime*.28));
      float sparkle=smoothstep(.46,.74,sparkNoise);
      outgoingLight+=vec3(.08,.13,.17)*sparkle;
      #include <opaque_fragment>
    `);
    };
    waterMaterial.customProgramCacheKey = () => "antarctic-reflected-water-v1";
    const water = mesh(scene, geometry("water", () => new THREE2.PlaneGeometry(24e3, 24e3)), waterMaterial, 0, -40, 0);
    water.rotation.x = -Math.PI / 2;
    water.castShadow = false;
    water.visible = false;
    const deepWaterMaterial = new THREE2.MeshBasicMaterial({ color: "#06304f" });
    materials.add(deepWaterMaterial);
    const deepWater = mesh(scene, geometry("water", () => new THREE2.PlaneGeometry(24e3, 24e3)), deepWaterMaterial, 0, -650, 0);
    deepWater.rotation.x = -Math.PI / 2;
    deepWater.castShadow = false;
    deepWater.visible = false;
    const footprints = createL2Footprints(THREE2, scene, { max: 24, groundY: 70 });
    const landingWash = /* @__PURE__ */ new Map();
    function syncLandings(platforms, time, enabled) {
      applyRoute((platforms || []).map((p) => ({ x: p.z, z: p.x, r: p.r })));
      landingSolids = [];
      if (!enabled) {
        for (const g of landingWash.values()) g.removeFromParent();
        landingWash.clear();
        return;
      }
      const ids = /* @__PURE__ */ new Set();
      for (const p of platforms) {
        ids.add(p.id);
        let g = landingWash.get(p.id);
        if (!g) {
          g = wash(scene, 98, 98, 0, 0, 2, p.shape === "circle", false);
          landingWash.set(p.id, g);
        }
        const collapse = p.collapsedAt === void 0 ? 0 : Math.min(140, 420 * Math.max(0, time - p.collapsedAt) ** 2);
        const surgeY = p.surgeY || 0;
        g.position.set(p.z, -39.3 + surgeY * 0.35, p.x);
        g.scale.set(p.r / 50, 1, p.r / 50);
        g.visible = p.collapsedAt === void 0 || time - p.collapsedAt < 0.2;
        if (collapse < 140) landingSolids.push(new THREE2.Box3(new THREE2.Vector3(p.z - p.r - 3, p.h + surgeY - 126 * p.r / 50 - collapse - 26, p.x - p.r - 3), new THREE2.Vector3(p.z + p.r + 3, p.h + surgeY + 2 - collapse, p.x + p.r + 3)));
      }
      for (const [id, g] of landingWash) if (!ids.has(id)) {
        g.removeFromParent();
        landingWash.delete(id);
      }
    }
    let tick = 0, reflectionReady = false;
    function update(time, camera, enabled, gameplay = {}) {
      clock.value = time;
      water.visible = enabled;
      deepWater.visible = enabled;
      if (!enabled) return;
      updateOrcas(time);
      const ant = gameplay?.antarctic;
      if (ant?.escortHops > 0 && gameplay.whale?.visible) {
        if (!escortPair) {
          escortPair = [-1, 1].map((side, i) => {
            const floe = new THREE2.Group();
            mesh(floe, slab(42, 42, 34, 3, i + 4, false, false, true), ice, 0, -6, 0);
            mesh(floe, slab(44, 44, 10, 3, i + 4, false, true, true), landingSnow, 0, 0, 0);
            wash(floe, 44, 44, 0, 0, i + 4);
            const bird = new THREE2.Mesh(new THREE2.PlaneGeometry(46, 46), penguinBilMat);
            bird.position.set(0, 21, 0);
            bird.castShadow = false;
            floe.add(bird);
            scene.add(floe);
            return { floe, bird, side };
          });
        }
        for (const item of escortPair) {
          let lat = 114;
          let wx = gameplay.whale.x + item.side * lat * 0.707;
          let wz = gameplay.whale.z - item.side * lat * 0.707;
          for (let tries = 0; tries < 5 && !isPadClear(wx, wz, 34); tries++) {
            lat += 26;
            wx = gameplay.whale.x + item.side * lat * 0.707;
            wz = gameplay.whale.z - item.side * lat * 0.707;
          }
          item.floe.visible = true;
          item.floe.position.set(wx, -14 + Math.sin(time * 3.8 + item.side) * 2.5, wz);
          item.bird.quaternion.copy(camera.quaternion);
          if (item.side < 0) item.bird.scale.x = -1;
        }
      } else if (escortPair) {
        for (const item of escortPair) item.floe.visible = false;
      }
      clearDecor();
      if (reflectionReady && ++tick % reflectionInterval()) return;
      camera.updateMatrixWorld();
      mirrorCamera.copy(camera, false);
      mirrorCamera.position.copy(camera.position);
      mirrorCamera.position.y = -80 - camera.position.y;
      camera.getWorldDirection(direction);
      direction.y *= -1;
      worldUp.setFromMatrixColumn(camera.matrixWorld, 1);
      worldUp.y *= -1;
      mirrorCamera.up.copy(worldUp);
      targetPoint.copy(mirrorCamera.position).add(direction);
      mirrorCamera.lookAt(targetPoint);
      mirrorCamera.updateMatrixWorld();
      textureMatrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(mirrorCamera.projectionMatrix).multiply(mirrorCamera.matrixWorldInverse);
      const previousTarget = renderer.getRenderTarget(), previousClipping = renderer.clippingPlanes, previousShadows = renderer.shadowMap.autoUpdate;
      water.visible = false;
      renderer.clippingPlanes = [clipPlane];
      renderer.shadowMap.autoUpdate = false;
      try {
        renderer.setRenderTarget(target);
        renderer.clear();
        renderer.render(scene, mirrorCamera);
        reflectionReady = true;
      } finally {
        renderer.setRenderTarget(previousTarget);
        renderer.clippingPlanes = previousClipping;
        renderer.shadowMap.autoUpdate = previousShadows;
        water.visible = true;
      }
    }
    function dispose() {
      water.removeFromParent();
      deepWater.removeFromParent();
      if (escortPair) {
        for (const item of escortPair) item.floe.removeFromParent();
        escortPair = null;
      }
      footprints.dispose();
      orcas.clear();
      solidIce.clear();
      landingSolids = [];
      routePads = [];
      padBoxes = [];
      routeSig = "";
      lastColonyRoot = null;
      decorChunks.clear();
      for (const g of landingWash.values()) g.removeFromParent();
      landingWash.clear();
      target.dispose();
      for (const g of geometries.values()) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
      pbrSet = null;
      pbrBound.clear();
    }
    return {
      populate,
      addColonyShelf,
      getColonyRoot,
      createLanding,
      syncLandings,
      setRoute,
      clearDecor,
      update,
      dispose,
      prepare: prepareL2Pbr,
      pbrStatus: () => ({ loaded: Boolean(pbrSet), error: pbrError ? pbrError.message || String(pbrError) : null, bound: [...pbrBound.values()].map((r) => r.role) }),
      footprints: { noteLanding: footprints.noteLanding, reset: footprints.reset, update: footprints.update, get count() {
        return footprints.count;
      }, get capacity() {
        return footprints.capacity;
      } }
    };
  }
  var init_world_antarctic = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/world-antarctic.js"() {
      init_l2_footprints();
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/world-penguins.js
  var world_penguins_exports = {};
  __export(world_penguins_exports, {
    createPenguinKit: () => createPenguinKit
  });
  function createPenguinKit(THREE2) {
    const textures = [], geometries = [], materials = [], birds = /* @__PURE__ */ new Set();
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const smooth = (a, b, v) => {
      const t = clamp((v - a) / (b - a));
      return t * t * (3 - 2 * t);
    };
    const noise = (x, y) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };
    const wrapAngle = (a) => {
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      return a;
    };
    function worldPose(node) {
      let wx = 0, wz = 0, bodyYaw = 0, n = node;
      while (n) {
        wx += n.position.x;
        wz += n.position.z;
        bodyYaw += n.rotation.y;
        n = n.parent;
      }
      return { wx, wz, bodyYaw };
    }
    const profile = [[0, 0], [2.5, 7.5], [5, 11.4], [10, 14.3], [17, 15.5], [24, 15], [30, 13.5], [34, 14.5], [40, 16], [45, 15.7], [49, 13.8], [52.5, 9.8], [55, 0]];
    function radiusAt(y) {
      if (y <= 0 || y >= 55) return 0;
      let i = 0;
      while (i < profile.length - 2 && y > profile[i + 1][0]) i++;
      const a = profile[i], b = profile[i + 1];
      const before = profile[Math.max(0, i - 1)], after = profile[Math.min(profile.length - 1, i + 2)];
      const t = (y - a[0]) / (b[0] - a[0]), d = b[0] - a[0];
      const ma = (b[1] - before[1]) / (b[0] - before[0]);
      const mb = (after[1] - a[1]) / (after[0] - a[0]);
      return Math.max(0, (2 * t * t * t - 3 * t * t + 1) * a[1] + (t * t * t - 2 * t * t + t) * d * ma + (-2 * t * t * t + 3 * t * t) * b[1] + (t * t * t - t * t) * d * mb);
    }
    function canvasTexture(canvas, color = false) {
      const t = host.bakedTexture(THREE2, canvas);
      t.magFilter = THREE2.LinearFilter;
      t.minFilter = THREE2.LinearMipmapLinearFilter;
      t.anisotropy = 4;
      if (color) t.colorSpace = THREE2.SRGBColorSpace;
      textures.push(t);
      return t;
    }
    function makeAtlas2() {
      return { map: canvasTexture("penguins-0.png", true), normalMap: canvasTexture("penguins-1.png"), roughnessMap: canvasTexture("penguins-2.png") };
    }
    const atlas = makeAtlas2();
    const coat = new THREE2.MeshPhysicalMaterial({
      ...atlas,
      color: "#ffffff",
      roughness: 1,
      metalness: 0,
      normalScale: new THREE2.Vector2(0.42, 0.42),
      sheen: 0.38,
      sheenColor: new THREE2.Color("#e6ebff"),
      sheenRoughness: 0.95
    });
    const eyeMaterial = new THREE2.MeshPhysicalMaterial({
      color: "#101826",
      roughness: 0.12,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.08
    });
    materials.push(coat, eyeMaterial);
    function remember(geometry) {
      geometries.push(geometry);
      return geometry;
    }
    const HEAD_PIVOT = 30.6, CUT_J = 15;
    const RESPONSE_DUR = 1.4, MAX_YAW = 0.32;
    function bodyGeometry(part) {
      const segments = 40, rings = 28;
      const lo = part === "lower" ? 0 : CUT_J;
      const hi = part === "upper" ? rings : CUT_J;
      const p = [], uv = [], ids = [];
      for (let j = lo; j <= hi; j++) {
        const v = 0.5 - 0.5 * Math.cos(j / rings * Math.PI), y = v * 55, r = radiusAt(y);
        const zScale = 0.79 + 0.04 * smooth(27, 42, y);
        const frontShift = 0.7 * smooth(28, 42, y);
        for (let i = 0; i <= segments; i++) {
          const u = i / segments, angle = (u - 0.5) * Math.PI * 2;
          p.push(Math.sin(angle) * r, y, Math.cos(angle) * r * zScale + frontShift);
          uv.push(u * 0.749, v);
        }
      }
      const rows = hi - lo + 1;
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < segments; i++) {
          const a = j * (segments + 1) + i, b = a + segments + 1;
          ids.push(a, a + 1, b, a + 1, b + 1, b);
        }
      }
      const g = new THREE2.BufferGeometry();
      g.setAttribute("position", new THREE2.Float32BufferAttribute(p, 3));
      g.setAttribute("uv", new THREE2.Float32BufferAttribute(uv, 2));
      g.setIndex(ids);
      g.computeVertexNormals();
      const normals = g.attributes.normal;
      for (let j = 0; j <= rows - 1; j++) {
        const a = j * (segments + 1), b = a + segments;
        const n = new THREE2.Vector3().fromBufferAttribute(normals, a).add(new THREE2.Vector3().fromBufferAttribute(normals, b)).normalize();
        normals.setXYZ(a, n.x, n.y, n.z);
        normals.setXYZ(b, n.x, n.y, n.z);
      }
      return g;
    }
    const patches = { dark: [0.755, 0.755, 0.24, 0.24], gold: [0.755, 0.505, 0.24, 0.24], red: [0.755, 0.255, 0.24, 0.24], cream: [0.755, 5e-3, 0.24, 0.24] };
    function patch(g, name) {
      const [x, y, w, h] = patches[name], uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, x + uv.getX(i) * w, y + uv.getY(i) * h);
      return g;
    }
    function ellipsoid(sx, sy, sz, x, y, z, color, rotateZ = 0, width = 16, height = 10) {
      const g = new THREE2.SphereGeometry(1, width, height);
      if (color) patch(g, color);
      g.scale(sx, sy, sz);
      if (rotateZ) g.rotateZ(rotateZ);
      g.translate(x, y, z);
      return g;
    }
    function merge(parts) {
      const positions = [], normals = [], uvs = [], indices = [];
      let offset = 0;
      for (const g of parts) {
        positions.push(...g.attributes.position.array);
        normals.push(...g.attributes.normal.array);
        uvs.push(...g.attributes.uv.array);
        if (g.index) for (let i of g.index.array) indices.push(i + offset);
        else for (let i = 0; i < g.attributes.position.count; i++) indices.push(i + offset);
        offset += g.attributes.position.count;
        g.dispose();
      }
      const merged = new THREE2.BufferGeometry();
      merged.setAttribute("position", new THREE2.Float32BufferAttribute(positions, 3));
      merged.setAttribute("normal", new THREE2.Float32BufferAttribute(normals, 3));
      merged.setAttribute("uv", new THREE2.Float32BufferAttribute(uvs, 2));
      merged.setIndex(indices);
      merged.computeBoundingSphere();
      return remember(merged);
    }
    function makeBodyLower() {
      const parts = [bodyGeometry("lower")];
      for (const side of [-1, 1]) {
        parts.push(ellipsoid(3.7, 11, 4.4, side * 14.8, 22.5, 0.3, "dark", side * 0.28, 16, 10));
        parts.push(ellipsoid(5.4, 2.2, 6.3, side * 6.4, 1.8, 5.4, "gold", side * 0.08, 14, 8));
        for (let toe = 0; toe < 3; toe++) parts.push(ellipsoid(1.6, 1.6, 2.7, side * 6.4 + (toe - 1) * 2.9, 1.5, 9, "gold", 0, 8, 6));
      }
      return merge(parts);
    }
    function makeHead(redCap) {
      const parts = [bodyGeometry("upper")];
      parts.push(ellipsoid(4.4, 2.2, 3.6, 0, 36.9, 14.5, "gold", 0, 20, 10));
      parts.push(ellipsoid(3.7, 1.15, 2.6, 0, 35.4, 14.8, "gold", 0, 16, 8));
      if (redCap) {
        const points = [[0, 61.2], [3, 61], [6.3, 60], [9.3, 57.9], [12.6, 54.1], [15, 49], [15.3, 47.1], [14.7, 46]];
        const cap = new THREE2.LatheGeometry(points.slice().reverse().map(([r, y]) => new THREE2.Vector2(r, y)), 32);
        cap.scale(1, 1, 0.85);
        patch(cap, "red");
        parts.push(cap);
        const rim = new THREE2.TorusGeometry(14.6, 2, 6, 24);
        rim.rotateX(Math.PI / 2);
        rim.scale(1, 1.25, 0.86);
        rim.translate(0, 47.1, 0);
        patch(rim, "red");
        parts.push(rim);
        parts.push(ellipsoid(4, 4.3, 3.9, 1.1, 63.3, 0, "cream", 0, 16, 10));
      }
      return merge(parts);
    }
    const bodies = [makeBodyLower(), makeBodyLower()];
    const heads = [makeHead(false), makeHead(true)];
    heads.forEach((head) => head.translate(0, -HEAD_PIVOT, 0));
    const eyeParts = [], glints = [];
    for (const side of [-1, 1]) {
      const eye = ellipsoid(2.1, 2.6, 1.15, side * 6.3, 0, 12.85, null, side * -0.08, 16, 10);
      eyeParts.push(eye);
      glints.push(ellipsoid(0.68, 0.77, 0.3, side * 6.3 - 0.45, 0.87, 13.88, "cream", 0, 8, 6));
    }
    const eyesGeometry = merge(eyeParts), glintsGeometry = merge(glints);
    const printGeometry = remember(new THREE2.SphereGeometry(1, 10, 6));
    printGeometry.scale(3, 0.14, 4.2);
    const printMaterial = new THREE2.MeshBasicMaterial({ color: "#c3d4e2", transparent: true, opacity: 0.3, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    materials.push(printMaterial);
    const shadowCanvas = "penguins-3.png";
    const shadowMaterial = new THREE2.MeshBasicMaterial({ map: canvasTexture(shadowCanvas), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
    materials.push(shadowMaterial);
    const shadowGeometry = remember(new THREE2.PlaneGeometry(42, 32));
    shadowGeometry.rotateX(-Math.PI / 2);
    function add(parent, { x = 0, y = 0, z = 0, scale = 1, redCap = false, seed = 0 } = {}) {
      const group = new THREE2.Group();
      group.position.set(x, y, z);
      group.scale.setScalar(scale);
      group.rotation.y = -Math.PI * 0.72 + Math.sin(seed * 1.79) * 0.13;
      group.userData.noBatch = true;
      const model = new THREE2.Mesh(bodies[redCap ? 1 : 0], coat);
      model.castShadow = true;
      model.receiveShadow = true;
      const headGroup = new THREE2.Group();
      headGroup.position.y = HEAD_PIVOT;
      const headModel = new THREE2.Mesh(heads[redCap ? 1 : 0], coat);
      headModel.castShadow = true;
      headModel.receiveShadow = true;
      const eyes = new THREE2.Group();
      eyes.position.y = 40.4 - HEAD_PIVOT;
      eyes.add(new THREE2.Mesh(eyesGeometry, eyeMaterial), new THREE2.Mesh(glintsGeometry, coat));
      headGroup.add(headModel, eyes);
      const shadow = new THREE2.Mesh(shadowGeometry, shadowMaterial);
      shadow.position.set(0, 0.12, 2);
      const prints = [];
      for (const side of [-1, 1]) {
        const pr = new THREE2.Mesh(printGeometry, printMaterial);
        pr.position.set(side * 5.4, 0.18, 6.4);
        pr.rotation.y = side * 0.15;
        pr.userData.noShadow = true;
        prints.push(pr);
      }
      group.add(shadow, model, headGroup, ...prints);
      group.traverse((n) => {
        n.userData.noBatch = true;
      });
      parent.add(group);
      const bird = { group, model, headModel, headGroup, eyes, seed, respondUntil: -1, respondDir: seed % 2 ? 1 : -1, targetYaw: 0, pokePending: false };
      birds.add(bird);
      return group;
    }
    function update(time, context = {}) {
      for (const bird of birds) {
        let owner = bird.group;
        while (owner.parent) owner = owner.parent;
        if (!owner.isScene) {
          birds.delete(bird);
          continue;
        }
        if (bird.pokePending) {
          bird.respondUntil = time + RESPONSE_DUR;
          bird.pokePending = false;
        }
        const phase = time + bird.seed * 1.37;
        bird.model.scale.y = 1 + Math.sin(phase * 1.55) * 3e-3;
        const blinkPhase = (phase % 5.7 + 5.7) % 5.7;
        const blink = blinkPhase < 0.17 ? Math.sin(blinkPhase / 0.17 * Math.PI) : 0;
        bird.eyes.scale.y = 1 - blink * 0.94;
        let yaw = Math.sin(phase * 0.6) * 0.04;
        if (time < bird.respondUntil) {
          const t = 1 - (bird.respondUntil - time) / RESPONSE_DUR;
          yaw += bird.targetYaw * Math.max(0, Math.sin(t * Math.PI));
        }
        bird.headGroup.rotation.y = yaw;
      }
    }
    function poke(target) {
      for (const bird of birds) {
        bird.pokePending = true;
        if (target && typeof target === "object") {
          const { wx, wz, bodyYaw } = worldPose(bird.group);
          const heading = Math.atan2(target.x - wx, target.z - wz);
          const rel = wrapAngle(heading - bodyYaw);
          bird.targetYaw = Math.max(-MAX_YAW, Math.min(MAX_YAW, rel));
          bird.respondDir = bird.targetYaw >= 0 ? 1 : -1;
        } else {
          const yaw = typeof target === "number" ? target : 0;
          bird.respondDir = Math.sign(yaw) || bird.respondDir;
          bird.targetYaw = bird.respondDir * MAX_YAW;
        }
      }
    }
    function dispose() {
      birds.clear();
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
    }
    return { add, update, dispose, poke };
  }
  var init_world_penguins = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/world-penguins.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/l2-response.js
  var l2_response_exports = {};
  __export(l2_response_exports, {
    createL2Response: () => createL2Response
  });
  function createL2Response() {
    let lastId = -1;
    const requests = [];
    function noteLanding(id, meta = {}, time = 0) {
      if (id === lastId) return false;
      lastId = id;
      requests.push({
        id,
        perfect: Boolean(meta.perfect),
        automatic: Boolean(meta.automatic),
        point: meta.point && typeof meta.point === "object" && Number.isFinite(meta.point.x) && Number.isFinite(meta.point.z) ? { x: meta.point.x, z: meta.point.z } : null,
        time
      });
      return true;
    }
    function drain() {
      return requests.splice(0, requests.length);
    }
    function reset() {
      lastId = -1;
      requests.length = 0;
    }
    return {
      noteLanding,
      drain,
      reset,
      get pending() {
        return requests.length;
      },
      get lastLandedId() {
        return lastId;
      }
    };
  }
  var init_l2_response = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/l2-response.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/world-clearance.js
  function createRouteClearance(THREE2, options = {}) {
    let route = [], clearances = [], sightLines = [];
    const towardCamera = new THREE2.Vector3(-0.604, 0.52, -0.604).normalize(), hitPoint = new THREE2.Vector3();
    const boundsOf = (node) => {
      node.updateWorldMatrix(true, true);
      return new THREE2.Box3().setFromObject(node);
    };
    function setRoute(platforms) {
      route = platforms.map((p) => ({ x: p.baseZ ?? p.z, z: p.baseX ?? p.x, r: p.r, motion: p.motion }));
      clearances = [];
      sightLines = [];
      const limit = Math.min(route.length, options.limit || route.length);
      for (let i = 0; i < limit; i++) {
        const p = route[i], q = route[Math.min(i + 1, limit - 1)];
        const margin = Math.max(p.r, q.r) + Math.max(p.motion?.amplitude || 0, q.motion?.amplitude || 0) + (options.margin ?? 72);
        const b = new THREE2.Box3(new THREE2.Vector3(Math.min(p.x, q.x) - margin, -275, Math.min(p.z, q.z) - margin), new THREE2.Vector3(Math.max(p.x, q.x) + margin, 365, Math.max(p.z, q.z) + margin));
        clearances.push(b);
        for (const t of [0, 0.25, 0.5, 0.75, 1]) for (const y of [70, 175, 300]) {
          sightLines.push(new THREE2.Ray(new THREE2.Vector3(p.x + (q.x - p.x) * t, y, p.z + (q.z - p.z) * t), towardCamera));
        }
      }
    }
    function routeCenter(axis) {
      for (let i = 0; i < route.length - 1; i++) {
        const p2 = route[i], q = route[i + 1], a = (p2.x + p2.z) / 2, b = (q.x + q.z) / 2;
        if (axis <= b) {
          const t = THREE2.MathUtils.clamp((axis - a) / Math.max(1, b - a), 0, 1);
          return ((p2.x - p2.z) * (1 - t) + (q.x - q.z) * t) / 2;
        }
      }
      const p = route[route.length - 1];
      return p ? (p.x - p.z) / 2 : 0;
    }
    function obstructs(b) {
      if (clearances.some((lane) => lane.intersectsBox(b))) return true;
      const expanded = b.clone().expandByScalar(options.sightPadding ?? 82);
      return sightLines.some((ray) => ray.intersectBox(expanded, hitPoint) && ray.origin.distanceTo(hitPoint) < 2200);
    }
    function clearRoute(chunk) {
      chunk.updateMatrixWorld(true);
      const discard = [];
      chunk.traverse((node) => {
        for (let p = node.parent; p && p !== chunk; p = p.parent) if (p.userData.clearanceUnit) return;
        if (!(node.userData.clearanceUnit || node.isMesh)) return;
        let blocked = obstructs(boundsOf(node));
        if (blocked && node.userData.clearanceSide) {
          for (let i = 0; i < 12 && blocked; i++) {
            node.position.x += node.userData.clearanceSide * 28;
            node.position.z -= node.userData.clearanceSide * 28;
            blocked = obstructs(boundsOf(node));
          }
        }
        if (blocked) discard.push(node);
      });
      discard.forEach((node) => node.removeFromParent());
    }
    return { setRoute, routeCenter, clearRoute, obstructs };
  }
  var init_world_clearance = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/world-clearance.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/archive-surfaces.js
  function disposeTextureSet(set) {
    if (!set) return;
    for (const textures of Object.values(set)) for (const texture of Object.values(textures)) texture.dispose();
  }
  function disposeEntryTextures(entry, textures = entry?.textures) {
    if (!entry || entry.disposed || !textures) return;
    entry.disposed = true;
    disposeTextureSet(textures);
  }
  function loadTextureSet(THREE2) {
    const loader = new THREE2.TextureLoader(), requests = [];
    for (const kind of KINDS) for (const channel of CHANNELS) {
      requests.push(loader.loadAsync(host.resource(`./materials/archive/${kind}-${channel}.webp`)).then((loaded) => ({ kind, channel, texture: loaded })));
    }
    return Promise.allSettled(requests).then((results) => {
      const failed = results.find((result) => result.status === "rejected");
      if (failed) {
        for (const result of results) if (result.status === "fulfilled") result.value.texture.dispose();
        throw failed.reason;
      }
      const set = Object.fromEntries(KINDS.map((kind) => [kind, {}]));
      for (const result of results) {
        const { kind, channel, texture } = result.value;
        texture.colorSpace = channel === "albedo" ? THREE2.SRGBColorSpace : THREE2.NoColorSpace;
        texture.wrapS = THREE2.RepeatWrapping;
        texture.wrapT = THREE2.RepeatWrapping;
        texture.anisotropy = 4;
        texture.needsUpdate = true;
        set[kind][channel] = texture;
      }
      return set;
    });
  }
  function acquireTextureSet(THREE2) {
    let entry = sharedTextureSets.get(THREE2);
    if (!entry) {
      entry = { refs: 0, textures: null, promise: null, disposed: false };
      entry.promise = loadTextureSet(THREE2).then((textures) => {
        entry.textures = textures;
        if (entry.refs === 0) {
          disposeEntryTextures(entry, textures);
          if (sharedTextureSets.get(THREE2) === entry) sharedTextureSets.delete(THREE2);
        }
        return textures;
      }).catch((error) => {
        if (sharedTextureSets.get(THREE2) === entry) sharedTextureSets.delete(THREE2);
        throw error;
      });
      sharedTextureSets.set(THREE2, entry);
    }
    entry.refs++;
    return entry;
  }
  function releaseTextureSet(THREE2, entry) {
    if (!entry) return;
    entry.refs = Math.max(0, entry.refs - 1);
    if (entry.refs !== 0) return;
    const release = (textures) => {
      if (entry.refs !== 0) return;
      disposeEntryTextures(entry, textures);
      if (sharedTextureSets.get(THREE2) === entry) sharedTextureSets.delete(THREE2);
    };
    if (entry.textures) release(entry.textures);
    else entry.promise.then(release, () => {
    });
  }
  function createArchiveSurfaces(THREE2) {
    const materials = /* @__PURE__ */ new Map();
    let sharedEntry = null, preparePromise = null, ready = false, disposed = false;
    function bind(material, kind) {
      if (!ready || disposed) return;
      const set = sharedEntry?.textures?.[kind];
      if (!set) return;
      const record = materials.get(material);
      if (!record) return;
      let changed = false;
      if (material.map !== set.albedo) {
        material.map = set.albedo;
        changed = true;
      }
      if (material.normalMap !== set.normal) {
        material.normalMap = set.normal;
        changed = true;
      }
      if (material.roughnessMap !== set.roughness) {
        material.roughnessMap = set.roughness;
        changed = true;
      }
      if (changed) material.needsUpdate = true;
    }
    async function prepareOnce() {
      if (disposed) throw new Error("Archive surfaces are disposed");
      if (!sharedEntry) sharedEntry = acquireTextureSet(THREE2);
      const entry = sharedEntry;
      try {
        await entry.promise;
        if (disposed) throw new Error("Archive surfaces were disposed while loading");
        ready = true;
        for (const [material, record] of materials) bind(material, record.kind);
      } catch (error) {
        if (sharedEntry === entry) {
          releaseTextureSet(THREE2, entry);
          sharedEntry = null;
        }
        throw error;
      }
    }
    return {
      apply(material, kind) {
        if (disposed) throw new Error("Archive surfaces are disposed");
        if (!material || !KINDS.includes(kind)) throw new TypeError(`Unknown archive surface kind: ${kind}`);
        if (!materials.has(material)) materials.set(material, { kind, original: { map: material.map, normalMap: material.normalMap, roughnessMap: material.roughnessMap } });
        else materials.get(material).kind = kind;
        bind(material, kind);
        return material;
      },
      prepare() {
        if (disposed) return Promise.reject(new Error("Archive surfaces are disposed"));
        if (ready) {
          for (const [material, record] of materials) bind(material, record.kind);
          return Promise.resolve();
        }
        if (!preparePromise) preparePromise = prepareOnce().finally(() => {
          if (!ready) preparePromise = null;
        });
        return preparePromise;
      },
      dispose() {
        if (disposed) return;
        disposed = true;
        ready = false;
        const ownedTextures = sharedEntry?.textures;
        if (sharedEntry) {
          releaseTextureSet(THREE2, sharedEntry);
          sharedEntry = null;
        }
        for (const [material, record] of materials) {
          const set = ownedTextures?.[record.kind];
          let changed = false;
          if (set && material.map === set.albedo) {
            material.map = record.original.map;
            changed = true;
          }
          if (set && material.normalMap === set.normal) {
            material.normalMap = record.original.normalMap;
            changed = true;
          }
          if (set && material.roughnessMap === set.roughness) {
            material.roughnessMap = record.original.roughnessMap;
            changed = true;
          }
          if (changed) material.needsUpdate = true;
        }
        materials.clear();
        preparePromise = null;
      }
    };
  }
  var KINDS, CHANNELS, sharedTextureSets;
  var init_archive_surfaces = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/archive-surfaces.js"() {
      KINDS = ["concrete", "deck", "panel"];
      CHANNELS = ["albedo", "normal", "roughness"];
      sharedTextureSets = /* @__PURE__ */ new WeakMap();
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/archive-reveal.js
  function createRevealController() {
    let lastSeenCount = null;
    function countOf(telemetry) {
      if (Number.isFinite(telemetry.hops)) return Math.max(0, telemetry.hops);
      if (Number.isFinite(telemetry.currentId)) return Math.max(0, telemetry.currentId);
      return null;
    }
    function frame(telemetry) {
      const goalHops = telemetry?.goalHops;
      if (!telemetry || !Number.isFinite(goalHops) || goalHops <= 0) {
        return { progress: 1, phase: "standby", reset: false, reason: "no-telemetry", count: null };
      }
      const count = countOf(telemetry);
      if (count === null) {
        return { progress: 1, phase: "standby", reset: false, reason: "no-telemetry", count: null };
      }
      const reset2 = lastSeenCount !== null && count < lastSeenCount;
      lastSeenCount = reset2 ? count : Math.max(lastSeenCount ?? count, count);
      const progress = Math.min(1, Math.max(0, count / goalHops));
      const phase = progress <= 0 ? "approach" : progress >= 1 ? "unlocked" : "advancing";
      return { progress, phase, reset: reset2, reason: "telemetry", count };
    }
    function reset() {
      lastSeenCount = null;
    }
    return { frame, reset };
  }
  function lampState(progress, threshold, margin = 0.08) {
    const lit = progress >= threshold;
    const glow = Math.min(1, Math.max(0, (progress - threshold + margin) / margin));
    return { lit, glow, angle: 0.5 * glow };
  }
  function ringBandState(progress, bands = 3) {
    const p = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
    const out = [];
    for (let i = 0; i < bands; i++) {
      const start = i / bands, end = (i + 1) / bands;
      out.push(Math.min(1, Math.max(0, (p - start) / (end - start))));
    }
    return out;
  }
  var init_archive_reveal = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/archive-reveal.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/world-archive.js
  var world_archive_exports = {};
  __export(world_archive_exports, {
    createArchiveKit: () => createArchiveKit
  });
  function createArchiveKit(THREE2, scene) {
    const geometries = /* @__PURE__ */ new Map(), materials = /* @__PURE__ */ new Set(), mist = [];
    const creatures = [];
    let landmark;
    const reveal = createRevealController();
    let revealWell = null, revealBank = null, lastUpdate = -1;
    let ringBands = null;
    const progressLamps = [];
    const timeUniform = { value: 0 }, portalCenter = { value: new THREE2.Vector3() };
    const surfaces2 = createArchiveSurfaces(THREE2);
    const { setRoute: reserveRoute, routeCenter, clearRoute } = createRouteClearance(THREE2);
    let landmarkAxis = 3400;
    function setRoute(platforms) {
      reserveRoute(platforms);
      const end = platforms[Math.min(20, platforms.length - 1)];
      if (end) landmarkAxis = ((end.baseX ?? end.x) + (end.baseZ ?? end.z)) / 2 + 750;
      if (landmark) positionLandmark();
    }
    const rand = (a, b = 0) => {
      const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    const geo = (key, fn) => {
      if (!geometries.has(key)) geometries.set(key, fn());
      return geometries.get(key);
    };
    const material = (options) => {
      const m = new THREE2.MeshPhysicalMaterial(options);
      materials.add(m);
      return m;
    };
    const M = {
      concrete: material({ color: "#f2efea", roughness: 0.92 }),
      deck: material({ color: "#eeeae5", roughness: 0.72, metalness: 0.48 }),
      panel: material({ color: "#d8dad9", roughness: 0.74, metalness: 0.38 }),
      steel: material({ color: "#2d3036", roughness: 0.58, metalness: 0.52 }),
      edge: material({ color: "#9a978f", roughness: 0.46, metalness: 0.42 }),
      brass: material({ color: "#a28c5d", roughness: 0.66, metalness: 0.38 }),
      dark: material({ color: "#202124", roughness: 0.88 }),
      light: material({ color: "#d0ccc1", emissive: "#c0beb2", emissiveIntensity: 0.38, roughness: 0.5 }),
      amber: material({ color: "#c2a779", emissive: "#9a783f", emissiveIntensity: 0.24, roughness: 0.54 }),
      flesh: material({ color: "#42434b", roughness: 0.58, clearcoat: 0.12 }),
      sucker: material({ color: "#555057", roughness: 0.73 })
    };
    const landmarkMaterials = /* @__PURE__ */ new Map();
    for (const [name, source] of Object.entries(M)) {
      const distant = source.clone();
      distant.fog = false;
      distant.onBeforeCompile = (shader) => {
        shader.vertexShader = "varying float shaftDepth;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nshaftDepth=position.z;");
        shader.fragmentShader = "varying float shaftDepth;\n" + shader.fragmentShader;
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          "float back=smoothstep(48.,180.,shaftDepth);vec3 air=mix(vec3(.032,.037,.043),vec3(.36,.37,.40),back);outgoingLight=mix(outgoingLight,air,.16+.62*back);\n#include <opaque_fragment>"
        );
      };
      distant.customProgramCacheKey = () => "archive-aperture-air";
      materials.add(distant);
      landmarkMaterials.set(source, distant);
      if (["concrete", "deck", "panel"].includes(name)) {
        surfaces2.apply(source, name);
        surfaces2.apply(distant, name);
      }
    }
    for (const m of [M.concrete, M.panel, M.steel, M.edge, M.brass, M.dark]) {
      m.onBeforeCompile = (shader) => {
        shader.vertexShader = "varying float archiveHeight;\n" + shader.vertexShader;
        shader.vertexShader = shader.vertexShader.replace(
          "#include <project_vertex>",
          "#include <project_vertex>\narchiveHeight=(modelMatrix*vec4(transformed,1.0)).y;"
        );
        shader.fragmentShader = "varying float archiveHeight;\n" + shader.fragmentShader;
        const scatter = m === M.steel ? ".28" : ".40";
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `outgoingLight=mix(outgoingLight,vec3(.45,.51,.56),smoothstep(95.,760.,-archiveHeight)*${scatter});
#include <opaque_fragment>`
        );
      };
      m.customProgramCacheKey = () => m === M.steel ? "archive-iron-depth" : "archive-depth";
    }
    const G = {
      box: geo("box", () => new THREE2.BoxGeometry(1, 1, 1)),
      cylinder: geo("cylinder", () => new THREE2.CylinderGeometry(1, 1, 1, 10)),
      bolt: geo("bolt", () => new THREE2.CylinderGeometry(1, 1, 1, 6))
    };
    function mesh(parent, geometry, mat, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) {
      const m = new THREE2.Mesh(geometry, mat);
      m.position.set(x, y, z);
      m.scale.set(sx, sy, sz);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    }
    const tileSize = 96;
    function mapBoxFaces(geometry) {
      const { position, normal, uv } = geometry.attributes;
      for (let i = 0; i < position.count; i++) {
        const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
        const nx = normal.getX(i), ny = normal.getY(i), nz = normal.getZ(i);
        if (Math.abs(ny) > 0.62) uv.setXY(i, x / tileSize, -z / tileSize);
        else if (Math.abs(nx) > Math.abs(nz)) uv.setXY(i, -Math.sign(nx) * z / tileSize, y / tileSize);
        else uv.setXY(i, Math.sign(nz) * x / tileSize, y / tileSize);
      }
      return geometry;
    }
    function block(parent, mat, x, y, z, w, h, d) {
      if (mat === M.concrete || mat === M.panel || mat === M.deck) {
        const geometry = geo("cladding:" + w + ":" + h + ":" + d, () => mapBoxFaces(new THREE2.BoxGeometry(w, h, d)));
        return mesh(parent, geometry, mat, x, y, z);
      }
      return mesh(parent, G.box, mat, x, y, z, w, h, d);
    }
    function group(parent, x = 0, y = 0, z = 0) {
      const g = new THREE2.Group();
      g.position.set(x, y, z);
      parent.add(g);
      return g;
    }
    function beam(parent, a, b, r, mat = M.steel) {
      const start = new THREE2.Vector3(...a), end = new THREE2.Vector3(...b), delta = end.clone().sub(start), mid = start.add(end).multiplyScalar(0.5);
      const m = mesh(parent, G.cylinder, mat, mid.x, mid.y, mid.z, r, delta.length(), r);
      m.quaternion.setFromUnitVectors(new THREE2.Vector3(0, 1, 0), delta.normalize());
      return m;
    }
    function cap(w, d, height, r = 3, circle = false) {
      return geo("cap:" + w + ":" + d + ":" + height + ":" + r + ":" + circle, () => {
        const s = new THREE2.Shape(), x = -w / 2, z = -d / 2;
        if (circle) s.absarc(0, 0, w / 2 - r, 0, Math.PI * 2, false);
        else {
          s.moveTo(x + r, z);
          s.lineTo(x + w - r, z);
          s.quadraticCurveTo(x + w, z, x + w, z + r);
          s.lineTo(x + w, z + d - r);
          s.quadraticCurveTo(x + w, z + d, x + w - r, z + d);
          s.lineTo(x + r, z + d);
          s.quadraticCurveTo(x, z + d, x, z + d - r);
          s.lineTo(x, z + r);
          s.quadraticCurveTo(x, z, x + r, z);
        }
        const g = new THREE2.ExtrudeGeometry(s, { depth: Math.max(0.1, height - 2), bevelEnabled: true, bevelSize: 1, bevelThickness: 1, bevelSegments: 1, curveSegments: circle ? 24 : 4 });
        g.rotateX(-Math.PI / 2);
        g.translate(0, 1 - height, 0);
        return mapBoxFaces(g);
      });
    }
    function roof(parent, w, d, y) {
      mesh(parent, cap(w + 8, d + 8, 10), M.steel, 0, y - 3, 0);
      mesh(parent, cap(w, d, 5), M.deck, 0, y, 0);
      for (const x of [-1, 1]) for (const z of [-1, 1]) mesh(parent, G.bolt, M.brass, x * (w / 2 - 8), y + 0.15, z * (d / 2 - 8), 1.7, 1.3, 1.7);
      for (const side of [-1, 1]) {
        block(parent, M.edge, side * (w / 2 - 4), y + 0.5, 0, 3, 1.4, d - 9);
        block(parent, M.brass, 0, y + 0.7, side * (d / 2 - 4), w - 10, 1.5, 2);
      }
    }
    function rail(parent, a, b, y) {
      beam(parent, [a[0], y + 15, a[1]], [b[0], y + 15, b[1]], 1.1, M.brass);
      beam(parent, [a[0], y + 8, a[1]], [b[0], y + 8, b[1]], 0.55, M.edge);
      const count = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 22);
      const posts = parent.userData.archiveRailPosts || (parent.userData.archiveRailPosts = /* @__PURE__ */ new Set());
      for (let i = 0; i <= count; i++) {
        const t = i / count, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, key = `${x.toFixed(4)}:${y.toFixed(4)}:${z.toFixed(4)}`;
        if (posts.has(key)) continue;
        posts.add(key);
        const post = beam(parent, [x, y, z], [x, y + 16, z], 0.85, M.steel);
        post.userData.archiveRailPost = true;
      }
    }
    function tower(parent, x, z, w, d, top, height, variant = 0) {
      const g = group(parent, x, top, z);
      g.userData.clearanceUnit = true;
      block(g, M.concrete, 0, -height / 2 - 1, 0, w * 0.84, height - 2, d * 0.84);
      roof(g, w, d, 0);
      for (const side of [-1, 1]) {
        for (const dx of [-w * 0.39, w * 0.39]) block(g, M.steel, dx, -height / 2, side * d * 0.44, 5, height, 5);
        for (let y = -42; y > -Math.min(height, 230); y -= 94) for (const dx of [-w * 0.39, w * 0.39]) {
          const bolt = mesh(g, G.bolt, M.edge, dx, y, side * d * 0.475, 1.55, 1.8, 1.55);
          bolt.rotation.x = Math.PI / 2;
        }
        for (let y = -36; y > -height; y -= 83) {
          block(g, M.panel, 0, y, side * d * 0.435, w * 0.79, 23, 4);
          block(g, M.edge, 0, y + 14, side * d * 0.46, w * 0.87, 2.4, 4);
          beam(g, [-w * 0.37, y - 56, side * d * 0.45], [w * 0.37, y - 9, side * d * 0.45], 1.9);
          if (y === -36) {
            block(g, M.dark, side * w * 0.2, y, side * d * 0.46, 27, 7, 1);
            block(g, M.light, side * w * 0.2, y + 1, side * d * 0.468, 15, 1, 1);
          }
        }
        beam(g, [side * w * 0.46, -height, side * d * 0.22], [side * w * 0.46, -20, side * d * 0.22], 3.4, M.panel);
        for (let y = -28; y > -height; y -= 48) mesh(g, G.cylinder, M.edge, side * w * 0.46, y, side * d * 0.22, 4.7, 3, 4.7);
      }
      rail(g, [-w * 0.46, -d * 0.46], [-w * 0.46, d * 0.46], 0);
      rail(g, [w * 0.46, -d * 0.46], [w * 0.46, d * 0.46], 0);
      rail(g, [-w * 0.46, d * 0.46], [w * 0.46, d * 0.46], 0);
      if (variant % 2 === 0) {
        block(g, M.panel, w * 0.15, 9, d * 0.2, 29, 18, 25);
        block(g, M.dark, w * 0.15, 19, d * 0.2, 21, 2, 19);
      } else {
        block(g, M.panel, -w * 0.15, 13, d * 0.22, 23, 26, 29);
        block(g, M.amber, -w * 0.15, 17, d * 0.22 - 15, 10, 2, 1);
      }
      return g;
    }
    function ringSection(outer, inner, start, end, depth) {
      return geo(["ring", outer, inner, start, end, depth].join(":"), () => {
        const half = depth / 2, b = Math.min(1.6, half * 0.4, (outer - inner) * 0.25);
        const profile = [
          [inner + b, -half],
          [outer - b, -half],
          [outer, -half + b],
          [outer, half - b],
          [outer - b, half],
          [inner + b, half],
          [inner, half - b],
          [inner, -half + b]
        ];
        const subdivisions = Math.max(2, Math.ceil((end - start) / 0.08));
        const positions = [], normals = [], uvs = [], indices = [];
        for (let side = 0; side < profile.length; side++) {
          const from = profile[side], to = profile[(side + 1) % profile.length];
          const dr = to[0] - from[0], dz = to[1] - from[1], length = Math.hypot(dr, dz);
          const base = positions.length / 3;
          for (let j = 0; j <= subdivisions; j++) {
            const angle = start + (end - start) * j / subdivisions, c = Math.cos(angle), s = Math.sin(angle);
            for (const [radius, z] of [from, to]) {
              positions.push(c * radius, s * radius, z);
              normals.push(c * dz / length, s * dz / length, -dr / length);
              uvs.push(angle * (outer + inner) * 0.5 / tileSize, (radius - inner + z + half) / tileSize);
            }
            if (j < subdivisions) {
              const v = base + 2 * j;
              indices.push(v, v + 2, v + 1, v + 2, v + 3, v + 1);
            }
          }
        }
        for (const [angle, sign] of [[start, -1], [end, 1]]) {
          const c = Math.cos(angle), s = Math.sin(angle), base = positions.length / 3;
          for (const [r, z] of profile) {
            positions.push(c * r, s * r, z);
            normals.push(-s * sign, c * sign, 0);
            uvs.push(r / tileSize, z / tileSize);
          }
          for (let j = 1; j < profile.length - 1; j++) {
            if (sign < 0) indices.push(base, base + j, base + j + 1);
            else indices.push(base, base + j + 1, base + j);
          }
        }
        const geometry = new THREE2.BufferGeometry();
        geometry.setAttribute("position", new THREE2.Float32BufferAttribute(positions, 3));
        geometry.setAttribute("normal", new THREE2.Float32BufferAttribute(normals, 3));
        geometry.setAttribute("uv", new THREE2.Float32BufferAttribute(uvs, 2));
        geometry.setIndex(indices);
        return geometry;
      });
    }
    function gate() {
      const g = new THREE2.Group();
      const start = Math.PI * 0.585, end = Math.PI * 2.415;
      for (let i = 0; i < 28; i++) {
        const a = start + (end - start) * i / 28 + 3e-3, b = start + (end - start) * (i + 1) / 28 - 3e-3;
        mesh(g, ringSection(250, 219, a, b, 55), M.steel);
        mesh(g, ringSection(239, 201, a, b, 41), M.concrete, 0, 0, -14);
        mesh(g, ringSection(204, 189, a, b, 27), M.panel, 0, 0, -34);
        mesh(g, ringSection(194, 188, a, b, 8), M.edge, 0, 0, -50);
      }
      for (let i = 0; i < 28; i++) {
        const a = start + (end - start) * (i + 0.5) / 28;
        const rib = block(g, M.steel, Math.cos(a) * 221, Math.sin(a) * 221, -41, 43, 4, 11);
        rib.rotation.z = a;
        const panel = block(g, i % 4 === 0 ? M.panel : M.concrete, Math.cos(a) * 225, Math.sin(a) * 225, -39, 27, 35, 5);
        panel.rotation.z = a;
        const inner = block(g, M.brass, Math.cos(a) * 194, Math.sin(a) * 194, -53, 8, 10, 5);
        inner.rotation.z = a;
        for (const offset of [-0.05, 0.05]) {
          const bolt = mesh(g, G.bolt, M.edge, Math.cos(a + offset) * 232, Math.sin(a + offset) * 232, -44, 1.7, 2, 1.7);
          bolt.rotation.x = Math.PI / 2;
        }
      }
      for (const a of [start, end]) for (let j = 0; j < 6; j++) {
        const r = 194 + j * 9, breakage = block(g, j % 2 ? M.panel : M.concrete, Math.cos(a) * r, Math.sin(a) * r, -8 + j % 3 * 9, 11, 8 + j % 3 * 9, 24);
        breakage.rotation.set(0.13 * j, 0.1 * (j - 2), a + 0.32 * (j % 2 ? 1 : -1));
      }
      for (let i = 0; i < 24; i++) {
        const a = start + (end - start) * i / 24 + 4e-3, b = start + (end - start) * (i + 1) / 24 - 4e-3, mid = (a + b) / 2;
        mesh(g, ringSection(293, 249, a, b, 74), M.panel, 0, 0, 24);
        mesh(g, ringSection(286, 275, a, b, 15), M.steel, 0, 0, -17);
        const gusset = block(g, M.steel, Math.cos(mid) * 263, Math.sin(mid) * 263, -15, 27, 5, 14);
        gusset.rotation.z = mid;
      }
      for (const side of [-1, 1]) {
        beam(g, [side * 267, -262, 10], [side * 218, -87, 5], 7, M.steel);
        beam(g, [side * 257, -231, 8], [side * 223, -108, 4], 4, M.edge);
        for (const y of [-238, -112]) {
          const joint = mesh(g, G.cylinder, M.brass, side * (y === -238 ? 260 : 223), y, 8, 11, 10, 11);
          joint.rotation.x = Math.PI / 2;
        }
        block(g, M.steel, side * 257, -264, 0, 55, 16, 62);
        beam(g, [side * 187, -155, -46], [side * 188, 50, -46], 1.5, M.edge);
        const wall = group(g);
        wall.userData.clearanceUnit = true;
        block(wall, M.concrete, side * 360, -70, 48, 190, 880, 112);
        block(wall, M.steel, side * 272, -70, -12, 9, 880, 18);
        for (let y = -390; y < 340; y += 92) {
          block(wall, M.panel, side * 363, y, -10, 171, 4, 8);
          block(wall, M.dark, side * 365, y + 19, -11, 137, 2, 1);
          for (const dx of [-67, 67]) {
            const bolt = mesh(wall, G.bolt, M.edge, side * 362 + dx, y + 12, -16, 2.2, 3, 2.2);
            bolt.rotation.x = Math.PI / 2;
          }
        }
        for (const offset of [15, 32]) beam(wall, [side * (360 + offset), -480, -22], [side * (360 + offset), 355, -22], 4, M.steel);
        for (let y = -375; y < 300; y += 105) {
          beam(wall, [side * 307, y, -25], [side * 335, y + 85, -25], 2.5, M.edge);
          beam(wall, [side * 335, y, -25], [side * 307, y + 85, -25], 2.5, M.edge);
        }
        block(wall, M.panel, side * 492, -15, 64, 310, 865, 120);
        for (let y = -345; y < 375; y += 148) {
          block(wall, M.steel, side * 494, y, -3, 298, 9, 13);
          const flange = block(wall, M.steel, side * 419, y + 59, -12, 9, 130, 19);
          flange.rotation.z = side * 0.22;
        }
      }
      block(g, M.panel, 0, 332, 54, 553, 143, 120);
      block(g, M.steel, 0, 266, -4, 520, 16, 24);
      for (const [y, z] of [[-145, -150], [-15, -60]]) {
        block(g, M.steel, 614, y - 14, z, 344, 19, 87);
        block(g, M.panel, 614, y - 3, z - 1, 340, 5, 85);
        block(g, M.dark, 615, y + 34, z + 23, 334, 66, 9);
        block(g, M.panel, 615, y + 74, z + 8, 341, 12, 35);
        for (const xx of [455, 535, 615, 695, 775]) {
          block(g, M.steel, xx, y + 32, z - 23, 8, 73, 13);
          const strut = block(g, M.panel, xx + 21, y + 31, z + 16, 4, 78, 5);
          strut.rotation.z = -0.56;
        }
        rail(g, [450, z - 39], [775, z - 39], y);
        for (const xx of [505, 669]) block(g, M.light, xx, y + 56, z + 16, 27, 1.6, 3);
      }
      block(g, M.panel, 0, -208, -5, 172, 9, 59);
      rail(g, [-82, 21], [82, 21], -202);
      return g;
    }
    const tentacleRadii = [19, 16, 13];
    function tentacleRadius(t, seed) {
      return 0.65 + Math.pow(1 - t, 0.82) * tentacleRadii[seed];
    }
    function taperedTube(points, seed) {
      return geo("tentacle:" + seed, () => {
        const curve = new THREE2.CatmullRomCurve3(points.map((p) => new THREE2.Vector3(...p))), n = 48, sides = 10, frames = curve.computeFrenetFrames(n, false), pos = [], uv = [], indices = [];
        for (let i = 0; i <= n; i++) {
          const t = i / n, p = curve.getPointAt(t), r = tentacleRadius(t, seed);
          for (let j = 0; j <= sides; j++) {
            const a = j / sides * Math.PI * 2, ridge = 1 + 0.045 * Math.sin(t * 92 + a * 4);
            const v = p.clone().addScaledVector(frames.normals[i], Math.cos(a) * r * ridge).addScaledVector(frames.binormals[i], Math.sin(a) * r * ridge);
            pos.push(v.x, v.y, v.z);
            uv.push(j / sides, t * 4);
            if (i && j) {
              const b = i * (sides + 1) + j - 1, a0 = b - sides - 1;
              indices.push(a0, a0 + 1, b, b, a0 + 1, b + 1);
            }
          }
        }
        const geometry = new THREE2.BufferGeometry();
        geometry.setAttribute("position", new THREE2.Float32BufferAttribute(pos, 3));
        geometry.setAttribute("uv", new THREE2.Float32BufferAttribute(uv, 2));
        geometry.setIndex(indices);
        geometry.computeVertexNormals();
        return geometry;
      });
    }
    function bake(root, key) {
      root.updateMatrixWorld(true);
      const buckets = /* @__PURE__ */ new Map(), result = new THREE2.Group();
      root.traverse((m) => {
        if (m.isMesh) {
          if (!buckets.has(m.material)) buckets.set(m.material, []);
          buckets.get(m.material).push(m);
        }
      });
      for (const [mat, nodes] of buckets) {
        const geometry = geo(key + ":" + mat.id, () => {
          const parts = nodes.map((m) => {
            const p = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
            return p.applyMatrix4(m.matrixWorld);
          });
          const count = parts.reduce((n, p) => n + p.attributes.position.count, 0), g = new THREE2.BufferGeometry();
          for (const [name, size] of [["position", 3], ["normal", 3], ["uv", 2]]) {
            const array = new Float32Array(count * size);
            let offset = 0;
            for (const part of parts) {
              if (part.attributes[name]) array.set(part.attributes[name].array, offset);
              offset += part.attributes.position.count * size;
            }
            g.setAttribute(name, new THREE2.BufferAttribute(array, size));
          }
          parts.forEach((p) => p.dispose());
          g.computeBoundingSphere();
          return g;
        });
        mesh(result, geometry, mat);
      }
      return result;
    }
    const tentaclePaths = [
      [[122, -204, 97], [100, -137, 98], [53, -91, 99], [12, -64, 98], [-5, -39, 94], [4, -7, 97], [32, 32, 96], [35, 67, 94], [26, 90, 93]],
      [[-129, -199, 138], [-108, -125, 139], [-78, -88, 138], [-30, -66, 136], [9, -57, 135], [52, -69, 137], [72, -91, 138]],
      [[139, -198, 172], [88, -149, 170], [57, -109, 166], [15, -91, 165], [-30, -86, 163], [-57, -96, 163]]
    ];
    function addTentacles(parent) {
      tentaclePaths.forEach((path, i) => {
        const model = new THREE2.Group();
        mesh(model, taperedTube(path, i), M.flesh);
        const curve = new THREE2.CatmullRomCurve3(path.map((p) => new THREE2.Vector3(...p)));
        for (let j = 4; j < 16; j++) {
          const t = j / 21, p = curve.getPointAt(t), r = tentacleRadius(t, i);
          const sucker = geo("sucker:" + i + ":" + j, () => new THREE2.TorusGeometry(Math.max(0.8, r * 0.18), 0.55, 4, 8));
          mesh(model, sucker, M.sucker, p.x - r * 0.32, p.y, p.z - r * 0.91);
        }
        const animal = bake(model, "tentacle:" + i);
        animal.userData.phase = i * 2;
        parent.add(animal);
        creatures.push(animal);
      });
    }
    const cloudNoise = `
    float hashGrid(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noiseGrid(vec2 p){
      vec2 cell=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(hashGrid(cell),hashGrid(cell+vec2(1.,0.)),f.x),
                 mix(hashGrid(cell+vec2(0.,1.)),hashGrid(cell+1.),f.x),f.y);
    }
    float cloud(vec2 p){
      return .53*noiseGrid(p)+.29*noiseGrid(p*2.07+7.4)+.13*noiseGrid(p*4.29-3.8)+.05*noiseGrid(p*8.36);
    }`;
    function shaftAtmosphere(fragment, transparent = false, extraUniforms = {}) {
      const extraDecl = Object.keys(extraUniforms).map((k) => `uniform float ${k};`).join(" ");
      const m = new THREE2.ShaderMaterial({
        uniforms: { archiveTime: timeUniform, portalCenter, ...extraUniforms },
        vertexShader: "varying vec2 localPoint; varying vec3 archivePoint; void main(){localPoint=position.xy;vec4 world=modelMatrix*vec4(position,1.);archivePoint=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",
        fragmentShader: `varying vec2 localPoint; varying vec3 archivePoint; uniform vec3 portalCenter; uniform float archiveTime;${extraDecl}
${cloudNoise}
void main(){${fragment}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
        transparent,
        depthWrite: !transparent,
        side: THREE2.DoubleSide,
        forceSinglePass: true
      });
      materials.add(m);
      return m;
    }
    function positionLandmark() {
      const offset = landmarkAxis * 0.132;
      landmark.position.set(landmarkAxis - offset, -landmarkAxis * 0.43, landmarkAxis + offset);
      landmark.rotation.y = Math.PI / 4 + 0.14;
      landmark.scale.set(1.85, 4.1, 2.9);
      portalCenter.value.copy(landmark.position);
    }
    function buildLandmark() {
      const root = bake(gate(), "main-bulkhead");
      root.name = "zero-department-bulkhead";
      addTentacles(root);
      root.traverse((node) => {
        if (!node.isMesh) return;
        node.material = landmarkMaterials.get(node.material) || node.material;
        node.castShadow = false;
        node.receiveShadow = false;
      });
      ringBands = {
        outer: landmarkMaterials.get(M.steel),
        middle: landmarkMaterials.get(M.concrete),
        inner: landmarkMaterials.get(M.panel),
        rib: landmarkMaterials.get(M.brass)
      };
      for (const m of Object.values(ringBands)) {
        if (m) m.emissive = new THREE2.Color("#8fb6a8");
      }
      const lightWell = shaftAtmosphere(`
      vec2 p=localPoint;
      float vapor=cloud(p*.014+vec2(3.0,archiveTime*.019));
      float drift=cloud(p*.005+vec2(-archiveTime*.011,1.7));
      vec2 aperture=(p-vec2(18.,-38.))/vec2(260.,300.);
      float daylight=exp(-0.95*dot(aperture,aperture))*(.42+.75*vapor);
      float shafts=cloud(vec2(p.x*.021+p.y*.004,p.y*.005)+drift);
      vec3 sky=vec3(.78,.84,.88)+vec3(.22,.24,.26)*shafts;
      float halo=clamp(daylight*(.62+.24*shafts)*revealWell,0.0,0.52);
      gl_FragColor=vec4(sky,halo);`, true, { revealWell: { value: 1 } });
      revealWell = lightWell.uniforms.revealWell;
      const air = mesh(root, geo("shaft-sky", () => new THREE2.PlaneGeometry(2800, 2300)), lightWell, 0, -65, 245);
      air.castShadow = false;
      air.receiveShadow = false;
      const condensation = shaftAtmosphere(`
      vec2 p=localPoint;
      float edges=(1.-smoothstep(.76,1.,abs(p.x)/555.))*(1.-smoothstep(.64,1.,abs(p.y)/155.));
      float vapor=cloud(p*vec2(.012,.018)+vec2(archiveTime*.036,1.5));
      float bank=smoothstep(.24,.76,vapor);
      vec3 fogTint=mix(vec3(.125,.137,.15),vec3(.48,.50,.51),bank);
      gl_FragColor=vec4(fogTint,edges*bank*.60*revealBank);`, true, { revealBank: { value: 1 } });
      revealBank = condensation.uniforms.revealBank;
      const cloudBank = mesh(root, geo("bulkhead-vapor", () => new THREE2.PlaneGeometry(1110, 310)), condensation, 80, -114, -91);
      cloudBank.castShadow = false;
      cloudBank.receiveShadow = false;
      scene.add(root);
      landmark = root;
      positionLandmark();
    }
    function createLanding(shape) {
      const g = new THREE2.Group(), circle = shape === "circle";
      mesh(g, cap(100, 100, 6, 3, circle), M.deck);
      mesh(g, cap(101, 101, 7, 3, circle), M.edge, 0, -4.9, 0);
      mesh(g, cap(102, 102, 9, 4, circle), M.steel, 0, -11.4, 0);
      mesh(g, cap(97, 97, 16, 4, circle), M.panel, 0, -16, 0);
      mesh(g, cap(84, 84, 6, 4, circle), M.dark, 0, -31, 0);
      if (circle) {
        const shaft = geo("round-shaft", () => {
          const geometry = new THREE2.CylinderGeometry(37, 37, 216, 32);
          const uv = geometry.attributes.uv;
          for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2 * Math.PI * 37 / tileSize, uv.getY(i) * 216 / tileSize);
          return geometry;
        });
        mesh(g, shaft, M.concrete, 0, -141, 0);
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          block(g, M.steel, Math.cos(a) * 37, -141, Math.sin(a) * 37, 3.2, 213, 3.2);
          const seam = block(g, M.dark, Math.cos(a) * 36, 0.1, Math.sin(a) * 36, 19, 0.24, 0.67);
          seam.rotation.y = -a;
        }
      } else {
        block(g, M.concrete, 0, -140, 0, 78, 214, 78);
        for (const x of [-39, 39]) for (const z of [-39, 39]) block(g, M.steel, x, -140, z, 3.8, 216, 3.8);
        block(g, M.dark, 0, 0.1, -17, 93, 0.24, 0.78);
        block(g, M.dark, 14, 0.1, 15, 0.78, 0.24, 63);
        for (const side of [-1, 1]) {
          block(g, M.steel, 0, -46, side * 40, 71, 9, 2.5);
          const brace = block(g, M.steel, 0, -149, side * 40.6, 3.6, 182, 2.4);
          brace.rotation.z = -0.39;
          for (const [x, y] of [[-34, -230], [34, -66]]) {
            block(g, M.panel, x, y, side * 40.7, 7, 10, 2);
            const head = mesh(g, G.bolt, M.edge, x, y, side * 42, 1.3, 0.8, 1.3);
            head.rotation.x = Math.PI / 2;
          }
          block(g, M.dark, side * 39.2, -148, 0, 1, 1.1, 72);
        }
        beam(g, [-40, -64, 22], [-40, -237, 22], 2.5, M.panel);
        for (const y of [-86, -166, -229]) mesh(g, G.cylinder, M.edge, -40, y, 22, 3.5, 2, 3.5);
        beam(g, [12, -245, -5], [12, -261, -5], 6, M.panel);
        beam(g, [12, -261, -5], [12, -274, -15], 6, M.panel);
        mesh(g, G.cylinder, M.steel, 12, -250, -5, 8, 2, 8);
      }
      for (let i = 0; i < 4; i++) {
        const a = (i + 0.5) * Math.PI / 2, r = circle ? 41 : 58, x = Math.cos(a) * r, z = Math.sin(a) * r;
        const witness = block(g, M.brass, x, 0.2, z, 6, 0.45, 1.35);
        witness.rotation.y = -a;
        mesh(g, G.bolt, M.dark, x * 0.92, 0.18, z * 0.92, 2, 0.45, 2);
        mesh(g, G.bolt, M.edge, x * 0.92, 0.52, z * 0.92, 1.25, 0.43, 1.25);
      }
      return g;
    }
    function serviceWalk(parent, x, z, side) {
      const length = 164, half = length / 2;
      const g = group(parent, x + side * (half + 53), -156, z - 12);
      g.userData.clearanceUnit = true;
      block(g, M.panel, 0, 0, 0, length, 4, 23);
      for (const edge of [-10, 10]) {
        block(g, M.steel, 0, -5, edge, length, 9, 3);
        rail(g, [-half, edge], [half, edge], 1.5);
      }
      for (let i = -2; i <= 2; i++) block(g, M.dark, i * 30, 2.1, 0, 1.4, 0.6, 19);
      for (const edge of [-9, 9]) beam(g, [-side * half, -49, edge], [0, -9, edge], 2.5);
    }
    function brokenWheel(parent, axis, offset) {
      const wheel = group(parent, axis + offset, -460, axis - offset);
      wheel.rotation.y = Math.PI / 4 - 0.17;
      wheel.userData.clearanceUnit = true;
      const start = -1.3, step = 0.22;
      for (let i = 0; i < 13; i++) {
        const a = start + i * step, b = a + step - 7e-3, middle = (a + b) / 2;
        mesh(wheel, ringSection(175, 148, a, b, 28), M.steel);
        mesh(wheel, ringSection(170, 151, a + 0.014, b - 0.014, 3), M.panel, 0, 0, -15);
        const clip = block(wheel, M.edge, Math.cos(middle) * 168, Math.sin(middle) * 168, -18, 7, 2, 3);
        clip.rotation.z = middle;
      }
    }
    function addSegmentLamp(chunk, index) {
      const side = index % 2 === 0 ? 1 : -1;
      const axis = index * 405;
      const distance = side * (231 + rand(index, side) * 35) + side * 53;
      const offset = routeCenter(axis) + distance;
      const x = axis + offset, z = axis - offset;
      const rig = group(chunk, x, -70, z);
      rig.userData.clearanceUnit = true;
      block(rig, M.edge, 0, 0, 0, 6, 10, 6);
      const pivot = group(rig, 0, 4, 0);
      block(pivot, M.brass, 0, 3, 0, 10, 1.2, 3);
      const lampMat = new THREE2.MeshStandardMaterial({ color: "#c9c5b8", emissive: "#9fd8b8", emissiveIntensity: 0.15, roughness: 0.5 });
      materials.add(lampMat);
      mesh(pivot, G.bolt, lampMat, 0, 1.6, 2.4, 1.4, 1.4, 1.4);
      progressLamps.push({ pivot, index, mat: lampMat });
    }
    function populate(chunk, index) {
      const place = (distance, advance = 0) => {
        const axis = index * 405 + advance, offset = routeCenter(axis) + distance;
        return [axis + offset, axis - offset];
      };
      for (const side of [-1, 1]) {
        const [x, z] = place(side * (231 + rand(index, side) * 35), side * 53);
        tower(chunk, x, z, 124 + rand(index, 3) * 29, 134, 8 + rand(index, side) * 24, 460 + rand(index, 1) * 130, index);
        serviceWalk(chunk, x, z, side);
        if ((index + (side < 0 ? 0 : 1)) % 3 === 0) {
          const [fx, fz] = place(side * 475, 220);
          tower(chunk, fx, fz, 150, 134, -45 + rand(index, side) * 70, 520, index + 1);
        }
      }
      if (index >= 0) addSegmentLamp(chunk, index);
      if (index >= 0 && index % 4 === 1) {
        brokenWheel(chunk, index * 405 + 205, routeCenter((index - 1) * 405) + 62);
      }
      clearRoute(chunk);
    }
    const voidMaterial = new THREE2.MeshBasicMaterial({ color: "#50565e", fog: false });
    materials.add(voidMaterial);
    const abyss = mesh(scene, geo("abyss", () => new THREE2.PlaneGeometry(24e3, 24e3)), voidMaterial, 0, -6500, 0);
    abyss.rotation.x = -Math.PI / 2;
    abyss.castShadow = false;
    abyss.visible = false;
    const vapor = shaftAtmosphere(`
    vec2 flow=localPoint*.0019+vec2(archiveTime*.013,-archiveTime*.008);
    float drift=cloud(flow);
    float bank=smoothstep(.20,.76,drift);
    vec3 toHaze=archivePoint-cameraPosition;
    float inside=smoothstep(.96,.998,dot(normalize(toHaze),normalize(portalCenter-cameraPosition)));
    float distanceFade=1.-smoothstep(1100.,4100.,length(toHaze))*.82;
    vec3 scattered=mix(vec3(.075,.087,.103),vec3(.245,.262,.284),bank);
    gl_FragColor=vec4(scattered,(.045+.39*bank)*distanceFade*(1.-.72*inside));`, true);
    for (const height of [-300, -715]) {
      const plane = mesh(scene, geo("chasm-mist", () => new THREE2.PlaneGeometry(15e3, 15e3)), vapor, 0, height, 0);
      plane.rotation.x = -Math.PI / 2;
      plane.rotation.z = height === -300 ? 0.2 : -0.61;
      plane.castShadow = false;
      plane.receiveShadow = false;
      plane.visible = false;
      mist.push(plane);
    }
    function update(time, enabled, telemetry) {
      abyss.visible = enabled;
      mist.forEach((p) => p.visible = enabled);
      if (enabled && !landmark) buildLandmark();
      if (landmark) landmark.visible = enabled;
      if (!enabled) {
        lastUpdate = -1;
        return;
      }
      timeUniform.value = time;
      const state = reveal.frame(telemetry);
      if (landmark && revealWell && revealBank) {
        const targetWell = 0.72 + 0.28 * state.progress;
        const targetBank = 1 - 0.45 * state.progress;
        if (state.reset) {
          revealWell.value = targetWell;
          revealBank.value = targetBank;
        } else {
          const dt = lastUpdate < 0 ? 0 : Math.max(0, Math.min(0.25, time - lastUpdate));
          const ease = 1 - Math.exp(-2.2 * dt);
          revealWell.value += (targetWell - revealWell.value) * ease;
          revealBank.value += (targetBank - revealBank.value) * ease;
        }
      }
      lastUpdate = time;
      const goalHops = Number.isFinite(telemetry?.goalHops) ? telemetry.goalHops : 18;
      const revealProgress = state.reason === "telemetry" ? state.progress : 0;
      for (const lamp of progressLamps) {
        const threshold = (lamp.index + 1) / goalHops;
        const st = lampState(revealProgress, threshold);
        lamp.pivot.rotation.z = st.angle;
        lamp.mat.emissiveIntensity = 0.15 + 0.85 * st.glow;
      }
      if (ringBands) {
        const bands = ringBandState(revealProgress);
        const bandGlow = (m, ramp) => {
          if (m) m.emissiveIntensity = 0.35 * ramp;
        };
        bandGlow(ringBands.outer, bands[0]);
        bandGlow(ringBands.middle, bands[1]);
        bandGlow(ringBands.inner, bands[2]);
        bandGlow(ringBands.rib, bands[2]);
      }
      for (const creature of creatures) {
        const phase = creature.userData.phase;
        creature.rotation.y = Math.sin(time * 0.16 + phase) * 0.018;
        creature.rotation.z = Math.sin(time * 0.13 + phase) * 0.012;
      }
    }
    let dockSignal;
    function syncDock(deck, platform) {
      if (!platform.dock) return;
      let mechanism = deck.userData.dockingRig;
      if (!mechanism) {
        if (dockSignal == null) dockSignal = material({ color: "#9af7d3", emissive: "#54dca7", emissiveIntensity: 0.7, roughness: 0.45 });
        const rig = group(deck);
        const fixed = group(rig);
        block(fixed, M.steel, 0, -9, -68, 36, 5, 9);
        for (const side2 of [-1, 1]) {
          block(fixed, M.edge, side2 * 14, -5, -61, 5, 5, 28);
          block(rig, M.brass, side2 * 14, -5, -42, 5, 5, 9.5);
        }
        const pivot = group(rig, -20, 5, -37);
        block(rig, M.steel, -20, 3, -37, 7, 9, 8);
        block(pivot, M.brass, 20, 0, 0, 40, 4.5, 3.8);
        const lamp = block(rig, M.amber, 20, 3, -37, 10, 4, 7);
        const portalGroup = group(deck, 0, 46, -42);
        const portalVoidMat = new THREE2.MeshBasicMaterial({ color: "#050709", side: THREE2.DoubleSide });
        const portalRimMat = new THREE2.MeshStandardMaterial({ color: "#32e8c0", emissive: "#1bd8b0", emissiveIntensity: 0.9, roughness: 0.3 });
        materials.add(portalVoidMat, portalRimMat);
        mesh(portalGroup, geo("frameless-void", () => new THREE2.PlaneGeometry(34, 62)), portalVoidMat, 0, 0, 0);
        mesh(portalGroup, geo("frameless-rim-top", () => new THREE2.BoxGeometry(38, 2.2, 2.2)), portalRimMat, 0, 31.5, 0);
        mesh(portalGroup, geo("frameless-rim-bot", () => new THREE2.BoxGeometry(38, 2.2, 2.2)), portalRimMat, 0, -31.5, 0);
        for (const sx of [-1, 1]) mesh(portalGroup, geo("frameless-rim-side", () => new THREE2.BoxGeometry(2.2, 65, 2.2)), portalRimMat, sx * 18, 0, 0);
        mechanism = { rig, fixed, pivot, lamp, portalGroup, portalRimMat };
        deck.userData.dockingRig = mechanism;
      }
      mechanism.rig.rotation.y = platform.incomingAxis === "x" ? 0 : Math.PI / 2;
      const side = platform.incomingAxis === "x" ? platform.z - platform.baseZ : platform.baseX - platform.x;
      mechanism.fixed.position.x = -side / deck.scale.x;
      const clearance = 1 - Math.min(1, Math.abs(side) / 8);
      mechanism.pivot.rotation.z = clearance * Math.PI * 0.48;
      mechanism.lamp.material = platform.dockOpen ? dockSignal : M.amber;
      dockSignal.emissiveIntensity = platform.dockOpen ? 0.85 : 0.55;
      if (mechanism.portalGroup) {
        mechanism.portalGroup.rotation.y = platform.incomingAxis === "x" ? 0 : Math.PI / 2;
        mechanism.portalGroup.position.y = platform.dockOpen ? 36 : 49;
        mechanism.portalGroup.scale.setScalar(platform.dockOpen ? 0.62 : 1.0);
        mechanism.portalRimMat.color.set(platform.dockOpen ? "#3ff2c8" : "#ff4b5e");
        mechanism.portalRimMat.emissive.set(platform.dockOpen ? "#1ed8af" : "#e62c45");
        mechanism.portalRimMat.emissiveIntensity = platform.dockOpen ? 0.65 : 1.15;
      }
    }
    function dispose() {
      landmark?.removeFromParent();
      abyss.removeFromParent();
      mist.forEach((p) => p.removeFromParent());
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      surfaces2.dispose();
    }
    return { populate, createLanding, setRoute, update, syncDock, dispose, prepare: surfaces2.prepare };
  }
  var init_world_archive = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/world-archive.js"() {
      init_world_clearance();
      init_archive_surfaces();
      init_archive_reveal();
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/voxel-lagoon.js
  function hash(value) {
    const n = Math.sin(value * 127.1 + 19.19) * 43758.5453;
    return n - Math.floor(n);
  }
  function createVoxelLagoon(THREE2, scene) {
    const bedGeometry = new THREE2.PlaneGeometry(PLANE_SIZE, PLANE_SIZE);
    bedGeometry.rotateX(-Math.PI / 2);
    const bedMaterial = new THREE2.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uCamera: { value: new THREE2.Vector3() } },
      vertexShader: bedVertex,
      fragmentShader: bedFragment,
      depthWrite: true,
      transparent: false,
      side: THREE2.FrontSide,
      toneMapped: true
    });
    const bed = new THREE2.Mesh(bedGeometry, bedMaterial);
    bed.name = "voxel-lagoon-bed";
    bed.position.y = -58;
    bed.frustumCulled = false;
    bed.visible = false;
    scene.add(bed);
    const waterGeometry = new THREE2.PlaneGeometry(PLANE_SIZE, PLANE_SIZE);
    waterGeometry.rotateX(-Math.PI / 2);
    const waterMaterial = new THREE2.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uCamera: { value: new THREE2.Vector3() }, uPadCount: { value: 0 }, uPads: { value: new Float32Array(MAX_SHADOWS * 4) } },
      vertexShader: waterVertex,
      fragmentShader: waterFragment,
      transparent: true,
      depthWrite: false,
      side: THREE2.FrontSide,
      toneMapped: true
    });
    const water = new THREE2.Mesh(waterGeometry, waterMaterial);
    water.name = "voxel-lagoon-water";
    water.position.y = WATER_Y;
    water.frustumCulled = false;
    water.renderOrder = 2;
    water.visible = false;
    scene.add(water);
    const maxVertices = MAX_RINGS * VERTICES_PER_RING;
    const positions = new Float32Array(maxVertices * 3), alphas = new Float32Array(maxVertices);
    const ringGeometry = new THREE2.BufferGeometry();
    const positionAttribute = new THREE2.BufferAttribute(positions, 3);
    positionAttribute.setUsage?.(THREE2.DynamicDrawUsage);
    const alphaAttribute = new THREE2.BufferAttribute(alphas, 1);
    alphaAttribute.setUsage?.(THREE2.DynamicDrawUsage);
    ringGeometry.setAttribute("position", positionAttribute);
    ringGeometry.setAttribute("aAlpha", alphaAttribute);
    ringGeometry.setDrawRange(0, 0);
    const ringMaterial = new THREE2.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: foamVertex,
      fragmentShader: foamFragment,
      transparent: true,
      depthWrite: false,
      side: THREE2.DoubleSide,
      forceSinglePass: true,
      toneMapped: true
    });
    const rings = new THREE2.Mesh(ringGeometry, ringMaterial);
    rings.name = "voxel-lagoon-platform-rings";
    rings.frustumCulled = false;
    rings.renderOrder = 3;
    rings.visible = false;
    scene.add(rings);
    let route = [], disposed = false, ringCount = 0;
    const ringState2 = new Float64Array(MAX_RINGS * 4), ringIds = new Array(MAX_RINGS).fill(null);
    const padData = waterMaterial.uniforms.uPads.value;
    let ringDirty = true;
    function setRoute(next) {
      route = Array.isArray(next) ? next.slice() : [];
    }
    function updateRingGeometry(camera, platforms) {
      const cx = camera?.position?.x || 0, cz = camera?.position?.z || 0;
      let count = 0, changed = false;
      for (const p of platforms || []) {
        const x = p?.z ?? p?.baseZ ?? p?.x ?? 0, z = p?.x ?? p?.baseX ?? p?.z ?? 0;
        if (Math.hypot(x - cx, z - cz) > 2150) continue;
        if (count >= MAX_RINGS) break;
        const r = Math.max(24, (Number(p.r) || 64) * 1.13), id = Number(p.id) || 0, offset = count * 4;
        if (ringIds[count] !== id || ringState2[offset] !== x || ringState2[offset + 1] !== z || ringState2[offset + 2] !== r) {
          ringIds[count] = id;
          ringState2[offset] = x;
          ringState2[offset + 1] = z;
          ringState2[offset + 2] = r;
          ringState2[offset + 3] = id;
          changed = true;
        }
        if (count < MAX_SHADOWS) {
          const j = count * 4;
          padData[j] = x;
          padData[j + 1] = z;
          padData[j + 2] = r;
          padData[j + 3] = p.h ?? 70;
        }
        count++;
      }
      if (count !== ringCount) {
        ringCount = count;
        changed = true;
      }
      waterMaterial.uniforms.uPadCount.value = Math.min(count, MAX_SHADOWS);
      if (!changed && !ringDirty) return;
      ringDirty = false;
      let vertex = 0;
      const push = (x, y, z, alpha) => {
        const i = vertex++;
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
        alphas[i] = alpha;
      };
      for (let ri = 0; ri < count; ri++) {
        const offset = ri * 4, x = ringState2[offset], z = ringState2[offset + 1], r = ringState2[offset + 2], id = ringState2[offset + 3];
        for (let band = 0; band < BAND_COUNT; band++) {
          const outer = band === 0 ? 2.8 : 10.8, inner = band === 0 ? 0.65 : 9.5, baseAlpha = band === 0 ? 0.73 : 0.46;
          for (let s = 0; s < SEGMENTS; s++) {
            if ((s + Math.floor(hash(id + band * 17) * 4)) % 11 === 0) continue;
            const a0 = s / SEGMENTS * Math.PI * 2, a1 = (s + 1) / SEGMENTS * Math.PI * 2;
            const shape = (a) => r * (1 + 0.032 * Math.cos(4 * a + id * 0.61)) + 0.9 * Math.sin(3 * a + id);
            const r0 = shape(a0) + inner, r1 = shape(a0) + outer, r2 = shape(a1) + outer, r3 = shape(a1) + inner;
            const x0 = x + Math.cos(a0) * r0, z0 = z + Math.sin(a0) * r0, x1 = x + Math.cos(a0) * r1, z1 = z + Math.sin(a0) * r1;
            const x2 = x + Math.cos(a1) * r2, z2 = z + Math.sin(a1) * r2, x3 = x + Math.cos(a1) * r3, z3 = z + Math.sin(a1) * r3;
            const variation = 0.72 + 0.28 * hash(id * 17 + s * 3 + band * 97);
            push(x0, WATER_Y + 0.19, z0, baseAlpha * variation);
            push(x1, WATER_Y + 0.19, z1, baseAlpha * 0.68 * variation);
            push(x2, WATER_Y + 0.19, z2, baseAlpha * 0.68 * variation);
            push(x0, WATER_Y + 0.19, z0, baseAlpha * variation);
            push(x2, WATER_Y + 0.19, z2, baseAlpha * 0.68 * variation);
            push(x3, WATER_Y + 0.19, z3, baseAlpha * variation);
          }
        }
      }
      positionAttribute.needsUpdate = true;
      alphaAttribute.needsUpdate = true;
      ringGeometry.setDrawRange(0, vertex);
    }
    function update(time, enabled, camera, platforms = []) {
      if (disposed) return;
      const active = Boolean(enabled);
      bed.visible = water.visible = rings.visible = active;
      if (!active) return;
      const t = Number.isFinite(time) ? time : 0;
      bedMaterial.uniforms.uTime.value = t;
      waterMaterial.uniforms.uTime.value = t;
      ringMaterial.uniforms.uTime.value = t;
      if (camera?.position) {
        bedMaterial.uniforms.uCamera.value.copy(camera.position);
        waterMaterial.uniforms.uCamera.value.copy(camera.position);
        water.position.x = Math.floor(camera.position.x / 512) * 512;
        water.position.z = Math.floor(camera.position.z / 512) * 512;
        bed.position.x = water.position.x;
        bed.position.z = water.position.z;
      } else if (route.length) {
        const p = route[Math.floor(route.length / 2)];
        water.position.x = p?.baseZ ?? p?.z ?? 0;
        water.position.z = p?.baseX ?? p?.x ?? 0;
        bed.position.x = water.position.x;
        bed.position.z = water.position.z;
      }
      updateRingGeometry(camera, platforms);
    }
    function dispose() {
      if (disposed) return;
      disposed = true;
      bed.removeFromParent();
      water.removeFromParent();
      rings.removeFromParent();
      bedGeometry.dispose();
      waterGeometry.dispose();
      ringGeometry.dispose();
      bedMaterial.dispose();
      waterMaterial.dispose();
      ringMaterial.dispose();
      route = [];
    }
    return { setRoute, update, dispose };
  }
  var VOXEL_LAGOON_WATER_Y, WATER_Y, PLANE_SIZE, MAX_RINGS, MAX_SHADOWS, SEGMENTS, BAND_COUNT, VERTICES_PER_RING, lagoonSkySource, waterVertex, waterFragment, bedVertex, bedFragment, foamVertex, foamFragment;
  var init_voxel_lagoon = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/voxel-lagoon.js"() {
      VOXEL_LAGOON_WATER_Y = -2.5;
      WATER_Y = VOXEL_LAGOON_WATER_Y;
      PLANE_SIZE = 6e3;
      MAX_RINGS = 20;
      MAX_SHADOWS = 8;
      SEGMENTS = 64;
      BAND_COUNT = 2;
      VERTICES_PER_RING = SEGMENTS * 6 * BAND_COUNT;
      lagoonSkySource = `
  float skyHash(vec2 p){return fract(sin(dot(p,vec2(17.23,81.91)))*23847.19);}
  float skyNoise(vec2 p){vec2 g=floor(p),u=fract(p);u=u*u*(3.-2.*u);
    return mix(mix(skyHash(g),skyHash(g+vec2(1,0)),u.x),mix(skyHash(g+vec2(0,1)),skyHash(g+1.),u.x),u.y);}
  vec3 lagoonSky(vec3 d){
    vec3 color=mix(vec3(.79,.876,.899),vec3(.57,.77,.895),smoothstep(-.20,.30,d.y));
    vec2 p=vec2(atan(d.x,d.z)*6.+9.1,d.y*8.+.72);
    float n=.56*skyNoise(p)+.28*skyNoise(p*2.12)+.115*skyNoise(p*4.56)+.045*skyNoise(p*9.2);
    float clouds=smoothstep(.43,.65,n)*smoothstep(-.35,-.025,d.y);
    return mix(color,mix(vec3(.87,.90,.90),vec3(.996,.985,.963),smoothstep(.40,.64,n)),clouds);
  }`;
      waterVertex = `
  varying vec3 vWorld;
  uniform float uTime;
  void main(){
    vec4 world=modelMatrix*vec4(position,1.0);
    vWorld=world.xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`;
      waterFragment = `
  precision highp float;
  ${lagoonSkySource}
  varying vec3 vWorld;
  uniform float uTime;
  uniform vec3 uCamera;
  uniform float uPadCount;
  uniform float uPads[32];
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  void main(){
    vec2 p=vWorld.xz;
    float t=uTime*.55;
    float a=p.x*.071+p.y*.033+t+sin(p.y*.034-t*.7);
    float b=p.y*.101-p.x*.023-t*.78+sin(p.x*.028+t*.34);
    float c=(p.x+p.y)*.157+t*1.3+sin(a)*1.4;
    vec3 n=normalize(vec3(.047*cos(a)-.024*cos(b)+.017*cos(c),1.,.033*cos(a)+.041*cos(b)+.009*cos(c)));
    vec3 viewDir=normalize(uCamera-vWorld), reflected=reflect(-viewDir,n);
    float dist=length(uCamera.xz-p),fresh=1.-smoothstep(780.,2100.,dist);
    float fresnel=pow(1.-max(dot(n,viewDir),0.),2.5);
    float swell=.5+.5*sin(p.x*.007-p.y*.009+sin(p.y*.018)*.7);
    vec3 base=mix(vec3(.030,.170,.228),vec3(.075,.385,.375),swell*.68+fresh*.2);
    float reflectedLight=.5+.5*sin(reflected.z*34.+sin(reflected.x*19.)*2.);
    vec3 color=mix(base,mix(vec3(.25,.47,.58),vec3(.68,.83,.83),reflectedLight),.11+fresnel*.65);
    float coverage=.24+(1.-fresh)*.46+fresnel*.28;
    // Reflect the actual island sides. The view ray meets each square's
    // front slab at a changing height, so stone, earth and turf appear in
    // their proper order below the waterline, displaced by the same waves.
    for(int i=0;i<8;i++){
      if(float(i)>=uPadCount)break;
      int j=i*4;vec2 center=vec2(uPads[j],uPads[j+1]);
      float r=uPads[j+2]/1.13,height=uPads[j+3];
      vec2 delta=p-center;
      float foot=max(abs(delta.x),abs(delta.y));
      float contact=1.-smoothstep(r*.82,r*1.37,foot);
      color*=1.-contact*.25;
      vec2 inv=1./(sign(reflected.xz)*max(abs(reflected.xz),vec2(.0001))+vec2(.00001));
      vec2 enter=(-r*.90-delta)*inv,leave=(r*.90-delta)*inv;
      vec2 low=min(enter,leave),high=max(enter,leave);
      float hit=max(low.x,low.y),exitAt=min(high.x,high.y);
      float y=reflected.y*max(hit,0.)-2.5;
      float edge=clamp((exitAt-hit)*.17,0.,1.)*smoothstep(0.,3.,hit)*(1.-smoothstep(height-3.,height+2.,y));
      vec3 imageColor=mix(vec3(.045,.097,.131),vec3(.090,.128,.135),smoothstep(height*.37,height*.50,y));
      imageColor=mix(imageColor,vec3(.12,.217,.15),smoothstep(height*.79,height*.93,y));
      imageColor*=.78+.28*reflectedLight;
      color=mix(color,imageColor,edge*.72);coverage=mix(coverage,.69,edge);
    }
    // Elongated sun flecks and cloudy bands are strongest at grazing angles.
    float roll=.47*sin(a)+.36*sin(b)+.17*sin(c);
    float path=.32+.68*pow(.5+.5*sin(p.x*.004-p.y*.006+1.18),3.);
    float fineWave=sin(dot(p,vec2(.203,.371))+sin(a)*2.+sin(b)*1.4+t)+.38*sin(dot(p,vec2(-.438,.172))-t);
    float fleck=smoothstep(.51,.88,roll)*smoothstep(.48,1.02,fineWave)*path*(.24+.80*fresnel);
    color+=vec3(.83,.83,.65)*fleck;coverage=clamp(coverage+fleck,0.,.97);
    float haze=smoothstep(1550.,2850.,dist);
    color=mix(color,vec3(.36,.58,.65),haze);coverage=mix(coverage,1.,haze);
    gl_FragColor=vec4(color,coverage);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    if(haze>.001)gl_FragColor.rgb=mix(gl_FragColor.rgb,lagoonSky(normalize(vWorld-uCamera)),haze);
  }
`;
      bedVertex = `
  varying vec3 vWorld;
  void main(){
    vec4 world=modelMatrix*vec4(position,1.0);
    vWorld=world.xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`;
      bedFragment = `
  precision highp float;
  ${lagoonSkySource}
  varying vec3 vWorld;
  uniform float uTime;
  uniform vec3 uCamera;
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  void main(){
    vec2 p=vWorld.xz;
    float dist=length(uCamera.xz-p);
    vec2 flow=vec2(sin(p.y*.035+uTime*.54)+.58*sin(p.x*.051+p.y*.026),cos(p.x*.034-uTime*.36)+.47*sin(p.y*.054));
    vec2 refracted=p+flow*3.7;
    vec2 cell=floor(refracted/20.),local=fract(refracted/20.);
    float fine=hash(cell),shelf=hash(floor((cell+2.)/3.)),shoal=hash(floor(cell/7.));
    float lightness=clamp(.43*shelf+.16*fine+.41*shoal,0.,1.);
    vec3 bottom=mix(vec3(.030,.170,.235),vec3(.42,.80,.70),smoothstep(.13,.88,lightness));
    bottom=mix(bottom,vec3(.37,.60,.63),pow(fine,6.)*.45);
    // Only raised faces show a short step. Continuous beveled joints would
    // give a natural lakebed the appearance of a tiled swimming pool.
    float neighbour=hash(cell-vec2(1,0));
    bottom*=1.-.13*max(fine-neighbour,0.)*(1.-smoothstep(.012,.15,local.x));
    float wave=sin(p.x*.049+p.y*.026+uTime*.45+.8*sin(p.y*.03))*cos(p.y*.043-p.x*.012-uTime*.33);
    bottom+=vec3(.09,.14,.11)*pow(max(wave,0.),7.);
    float distanceFade=smoothstep(820.,1650.,dist);
    vec3 color=mix(bottom,mix(vec3(.026,.22,.32),vec3(.12,.31,.40),shoal*.38),distanceFade);
    float haze=smoothstep(1550.,2850.,dist);color=mix(color,vec3(.36,.58,.65),haze);
    gl_FragColor=vec4(color,1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    if(haze>.001)gl_FragColor.rgb=mix(gl_FragColor.rgb,lagoonSky(normalize(vWorld-uCamera)),haze);
  }
`;
      foamVertex = `
  attribute float aAlpha;
  varying float vAlpha;
  varying vec3 vWorld;
  uniform float uTime;
  void main(){
    vAlpha=aAlpha;
    vec4 world=modelMatrix*vec4(position,1.0);
    world.y += .08*sin(uTime*1.3+position.x*.013+position.z*.017);
    vWorld=world.xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`;
      foamFragment = `
  precision highp float;
  varying float vAlpha;
  varying vec3 vWorld;
  uniform float uTime;
  void main(){
    float pulse=.78+.22*sin(uTime*1.4+vWorld.x*.018+vWorld.z*.013);
    float grain=.84+.16*sin(vWorld.x*.23+vWorld.z*.19);
    gl_FragColor=vec4(.64,.91,.88,vAlpha*pulse*grain);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/voxel-blocks.js
  function createVoxelBlocks(THREE2) {
    if (!THREE2?.Group || !THREE2?.Mesh) throw new TypeError("A Three.js namespace is required.");
    const geometries = /* @__PURE__ */ new Map(), tileCache = /* @__PURE__ */ new Map(), materials = {}, textures = /* @__PURE__ */ new Set();
    const palette = {
      grass: "#91bd54",
      grass2: "#a5c967",
      dirt: "#965a32",
      dirt2: "#b0713c",
      stone: "#879097",
      stone2: "#a5adb0",
      stone3: "#6a7378",
      red: "#a83b2e",
      red2: "#d45a35",
      wood: "#593b30",
      gold: "#edb94b",
      gold2: "#f5d575",
      roof: "#247b73",
      roof2: "#398f83",
      roof3: "#1d5d5c",
      white: "#f5f3e7",
      leaf: "#377c4b",
      leaf2: "#5b9e50",
      cyan: "#63d5df",
      lamp: "#ffd977"
    };
    const roughness = {
      grass: 0.86,
      grass2: 0.88,
      dirt: 0.94,
      dirt2: 0.91,
      stone: 0.87,
      stone2: 0.82,
      stone3: 0.9,
      red: 0.63,
      red2: 0.58,
      wood: 0.79,
      gold: 0.48,
      gold2: 0.4,
      roof: 0.78,
      roof2: 0.75,
      roof3: 0.82,
      white: 0.9,
      leaf: 0.7,
      leaf2: 0.68,
      cyan: 0.4,
      lamp: 0.36
    };
    const hash3 = (x, y = 0, s = 0) => {
      const n = Math.sin((x + 17) * 127.1 + (y + 31) * 311.7 + (s + 7) * 74.7) * 43758.5453;
      return n - Math.floor(n);
    };
    const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const shade = (c, f) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * f))));
    const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    function makePixelTexture(key, baseHex) {
      const keys = Object.keys(palette);
      const texture = host.bakedTexture(THREE2, "voxel-" + keys.indexOf(key) + ".png");
      texture.colorSpace = THREE2.SRGBColorSpace;
      texture.magFilter = THREE2.NearestFilter;
      texture.minFilter = THREE2.NearestMipmapNearestFilter;
      texture.generateMipmaps = true;
      texture.wrapS = texture.wrapT = THREE2.ClampToEdgeWrapping;
      texture.anisotropy = 2;
      textures.add(texture);
      return texture;
    }
    for (const [key, color] of Object.entries(palette)) {
      const map = makePixelTexture(key, color);
      const metalness = key === "gold" || key === "gold2" ? 0.22 : 0;
      const dunhuangTint = key === "roof" || key === "roof2" ? "#7cd8d6" : key === "roof3" ? "#45b8bc" : key === "red" || key === "red2" ? "#ffd2c2" : key === "gold" || key === "gold2" ? "#ffe69c" : "#ffffff";
      materials[key] = new THREE2.MeshPhysicalMaterial({ color: dunhuangTint, map, roughness: roughness[key], metalness, emissive: key === "gold" || key === "gold2" ? "#5c3c09" : "#000000", emissiveIntensity: key === "gold" || key === "gold2" ? 0.14 : 0, clearcoat: key === "red" || key === "red2" || key === "roof" ? 0.16 : 0, clearcoatRoughness: 0.68 });
    }
    const sodMaterial = materials.grass2.clone();
    sodMaterial.color.set("#a2ba70");
    const boxGeometry = (() => {
      const g = new THREE2.BoxGeometry(1, 1, 1);
      geometries.set("box", g);
      return g;
    })();
    function mesh(parent, geometry, material, x, y, z, sx = 1, sy = 1, sz = 1) {
      const m = new THREE2.Mesh(geometry, material);
      m.position.set(x, y, z);
      m.scale.set(sx, sy, sz);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    }
    function topBoundary(radius = 49.4) {
      const r = 5.4, h = radius;
      return [[-h + r, -h], [h - r, -h], [h, -h + r], [h, h - r], [h - r, h], [-h + r, h], [-h, h - r], [-h, -h + r]];
    }
    function area(poly) {
      let a = 0;
      for (let i = 0; i < poly.length; i++) {
        const p = poly[i], q = poly[(i + 1) % poly.length];
        a += p[0] * q[1] - q[0] * p[1];
      }
      return a * 0.5;
    }
    function clipConvex(subject, clip) {
      let output = subject;
      for (let k = 0; k < clip.length && output.length; k++) {
        const a = clip[k], b = clip[(k + 1) % clip.length], input = output;
        output = [];
        const side = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
        for (let i = 0; i < input.length; i++) {
          const s = input[i], e = input[(i + 1) % input.length], ds = side(s), de = side(e), sin = ds >= -1e-6, ein = de >= -1e-6;
          if (sin && ein) output.push(e);
          else if (sin && !ein) {
            const t = ds / (ds - de);
            output.push([s[0] + (e[0] - s[0]) * t, s[1] + (e[1] - s[1]) * t]);
          } else if (!sin && ein) {
            const t = ds / (ds - de);
            output.push([s[0] + (e[0] - s[0]) * t, s[1] + (e[1] - s[1]) * t], e);
          }
        }
      }
      return output;
    }
    function appendTopPolygon(target, poly) {
      if (poly.length < 3) return;
      const start = target.position.length / 3, cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cz = poly.reduce((s, p) => s + p[1], 0) / poly.length;
      const put = (x, z) => {
        target.position.push(x, 0, z);
        target.uv.push(0.5 + x / 100, 0.5 + z / 100);
        target.normal.push(0, 1, 0);
      };
      put(cx, cz);
      for (const p of poly) put(p[0], p[1]);
      for (let i = 0; i < poly.length; i++) target.index.push(start, start + 1 + (i + 1) % poly.length, start + 1 + i);
    }
    function appendTileSides(target, poly, bottomY = -2) {
      const put = (x, y, z, u, v, nx, nz) => {
        target.position.push(x, y, z);
        target.uv.push(u, v);
        target.normal.push(nx, 0, nz);
      };
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i], b = poly[(i + 1) % poly.length], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
        const nx = dz / len, nz = -dx / len, start = target.position.length / 3, u0 = 0.5 + a[0] / 100, u1 = 0.5 + b[0] / 100, v0 = 0.5 + a[1] / 100, v1 = 0.5 + b[1] / 100;
        put(a[0], 0, a[1], u0, v0, nx, nz);
        put(b[0], 0, b[1], u1, v1, nx, nz);
        put(a[0], bottomY, a[1], u0, v0, nx, nz);
        put(b[0], bottomY, b[1], u1, v1, nx, nz);
        target.index.push(start, start + 1, start + 2, start + 1, start + 3, start + 2);
      }
    }
    function geometryFrom(target, key) {
      const g = new THREE2.BufferGeometry();
      g.setAttribute("position", new THREE2.Float32BufferAttribute(target.position, 3));
      g.setAttribute("normal", new THREE2.Float32BufferAttribute(target.normal, 3));
      g.setAttribute("uv", new THREE2.Float32BufferAttribute(target.uv, 2));
      g.setIndex(target.index);
      g.computeBoundingSphere();
      geometries.set(key, g);
      return g;
    }
    function tileGeometries(shape, variant) {
      const key = `tiles:${shape}:${variant}`;
      if (tileCache.has(key)) return tileCache.get(key);
      const boundary = topBoundary(), groups = { grass: { position: [], normal: [], uv: [], index: [] }, grass2: { position: [], normal: [], uv: [], index: [] } }, sides = { position: [], normal: [], uv: [], index: [] };
      const n = 5, gap = 0.86, step = 100 / n;
      for (let row = 0; row < n; row++) for (let col = 0; col < n; col++) {
        const x0 = -50 + col * step + gap * 0.5, x1 = -50 + (col + 1) * step - gap * 0.5, z0 = -50 + row * step + gap * 0.5, z1 = -50 + (row + 1) * step - gap * 0.5;
        const cell = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], poly = clipConvex(cell, boundary);
        if (poly.length < 3) continue;
        if (area(poly) < 0) poly.reverse();
        const pick = hash3(col, row, variant + 3) > 0.87 ? "grass2" : "grass";
        appendTopPolygon(groups[pick], poly);
        appendTileSides(sides, poly, -2);
      }
      const result = { grass: geometryFrom(groups.grass, `${key}:grass`), grass2: geometryFrom(groups.grass2, `${key}:grass2`), sides: geometryFrom(sides, `${key}:sides`) };
      tileCache.set(key, result);
      return result;
    }
    function segmentBoundary(boundary, targetLength = 13) {
      const result = [];
      for (let i = 0; i < boundary.length; i++) {
        const a = boundary[i], b = boundary[(i + 1) % boundary.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), count = Math.max(1, Math.round(len / targetLength));
        for (let j = 0; j < count; j++) {
          const t = j / count;
          result.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
        }
      }
      return result;
    }
    function grassSodGeometry(shape, variant) {
      const key = `grass-sod:${shape}:${variant}`;
      if (geometries.has(key)) return geometries.get(key);
      const points = segmentBoundary(topBoundary(50.04)), position = [], normal = [], uv = [], index = [];
      for (let i = 0; i < points.length; i++) {
        const a = points[i], b = points[(i + 1) % points.length], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
        const nx = dz / len, nz = -dx / len, ha = 8 + Math.floor(hash3(i, variant, 313) * 6), hb = ha;
        const start = position.length / 3, cell = i % 25, col = cell % 5, row = Math.floor(cell / 5), u0 = col / 5 + 0.02, u1 = (col + 1) / 5 - 0.02, v0 = row / 5 + 0.02, v1 = (row + 1) / 5 - 0.02;
        const verts = [[a[0], 0, a[1], u0, v1], [b[0], 0, b[1], u1, v1], [a[0], -ha, a[1], u0, v0], [b[0], -hb, b[1], u1, v0]];
        for (const v of verts) {
          position.push(v[0], v[1], v[2]);
          uv.push(v[3], v[4]);
          normal.push(nx, 0, nz);
        }
        index.push(start, start + 1, start + 2, start + 1, start + 3, start + 2);
      }
      return geometryFrom({ position, normal, uv, index }, key);
    }
    function addSquareRockCourse(root, layer, top, bottom, courses, base, accents, seed) {
      const half = layer.half, margin = 4, range = 2 * (half - margin), courseHeight = (top - bottom) / courses, thickness = 0.8;
      for (let course = 0; course < courses; course++) {
        const cy = top - (course + 0.5) * courseHeight, blockHeight = courseHeight - 0.65;
        for (let face = 0; face < 4; face++) {
          let along = -range / 2, indexInRow = 0;
          while (along < range / 2 - 0.1) {
            const remaining = range / 2 - along, raw = 13 + hash3(indexInRow, face + seed, 421) * 13, width = Math.min(remaining, raw);
            const visibleWidth = Math.max(5, width - 0.55), center = along + width / 2, roll = hash3(indexInRow, face + course + seed, 617);
            const material = roll < 0.3 && accents.length ? accents[Math.floor(hash3(face, indexInRow + seed, 733) * accents.length)] : base;
            const edge = face < 2, sign = face % 2 === 0 ? -1 : 1;
            if (edge) mesh(root, boxGeometry, materials[material], sign * (half + 0.06), cy, center, thickness, blockHeight, visibleWidth);
            else mesh(root, boxGeometry, materials[material], center, cy, sign * (half + 0.06), visibleWidth, blockHeight, thickness);
            along += width;
            indexInRow++;
          }
        }
      }
    }
    function addSquareLayer(root, material, width, height, centerY) {
      mesh(root, boxGeometry, material, 0, centerY, 0, width, height, width);
    }
    function roundIsland(root, variant) {
      const key = "round-island:" + variant;
      if (!tileCache.has(key)) {
        let quad = function(m, p, n) {
          if (!byMaterial.has(m)) byMaterial.set(m, { position: [], normal: [], uv: [], index: [] });
          const g = byMaterial.get(m), i = g.position.length / 3;
          for (const [x, y, z] of p) {
            g.position.push(x, y, z);
            g.normal.push(...n);
            g.uv.push(n[0] === 0 ? 0.5 + x / 100 : 0.5 + z / 100, n[1] === 0 ? 1 + y / 95 : 0.5 + z / 100);
          }
          g.index.push(i, i + 1, i + 2, i, i + 2, i + 3);
        };
        const byMaterial = /* @__PURE__ */ new Map(), step = 100 / 11;
        const inside = (i, j) => Math.hypot(i, j) < 5.39;
        for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) {
          if (!inside(i, j)) continue;
          const a = (i - 0.5) * step, b = a + step, c = (j - 0.5) * step, d = c + step;
          quad(hash3(i, j, variant) > 0.84 ? "grass2" : "grass", [[a, 0, c], [a, 0, d], [b, 0, d], [b, 0, c]], [0, 1, 0]);
          for (const [dx, dz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            if (inside(i + dx, j + dz)) continue;
            const rim = dx < 0 ? [[a, c], [a, d]] : dx > 0 ? [[b, d], [b, c]] : dz < 0 ? [[b, c], [a, c]] : [[a, d], [b, d]];
            const r = hash3(i + dx, j + dz, variant + 5), grassy = -8 - Math.floor(r * 5);
            const steps = [[0, grassy, 1, "sod"], [grassy, -29, 1, r > 0.71 ? "dirt2" : "dirt"], [-29, -48, 0.97, r > 0.71 ? "stone2" : "stone"], [-48, -63, 0.92, r > 0.77 ? "stone3" : "stone"], [-63, -78, 0.86, "stone3"]];
            for (const [t, y, size, m] of steps) {
              const [[x1, z1], [x2, z2]] = rim;
              quad(m, [[x1 * size, y, z1 * size], [x2 * size, y, z2 * size], [x2 * size, t, z2 * size], [x1 * size, t, z1 * size]], [dx, 0, dz]);
            }
          }
        }
        const parts = /* @__PURE__ */ new Map();
        for (const [m, buf] of byMaterial) parts.set(m, geometryFrom(buf, key + ":" + m));
        tileCache.set(key, parts);
      }
      for (const [m, g] of tileCache.get(key)) mesh(root, g, m === "sod" ? sodMaterial : materials[m], 0, 0, 0);
    }
    const layers = [
      { top: -2, bottom: -29, half: 49.2, boxWidth: 98.4, material: "dirt" },
      { top: -29, bottom: -50, half: 47, boxWidth: 94, material: "stone" },
      { top: -50, bottom: -63, half: 44, boxWidth: 88, material: "stone2" },
      { top: -63, bottom: -78, half: 41, boxWidth: 82, material: "stone3" }
    ];
    function createLanding(shape, variant = 0) {
      if (disposed) throw new Error("Voxel blocks have been disposed.");
      const root = new THREE2.Group();
      root.name = "voxel-grass-earth-rock-landing";
      if (shape === "circle") {
        roundIsland(root, variant);
        return root;
      }
      const tile = tileGeometries(shape, Number.isFinite(variant) ? variant : 0);
      mesh(root, tile.grass, materials.grass, 0, 0, 0);
      mesh(root, tile.grass2, materials.grass2, 0, 0, 0);
      mesh(root, tile.sides, materials.grass2, 0, 0, 0);
      mesh(root, grassSodGeometry(shape, Number.isFinite(variant) ? variant : 0), sodMaterial, 0, 0, 0).name = "voxel-continuous-variable-grass-sod-edge";
      for (const L of layers) {
        const h = L.top - L.bottom, cy = (L.top + L.bottom) * 0.5;
        addSquareLayer(root, materials[L.material], L.boxWidth, h, cy);
      }
      addSquareRockCourse(root, layers[0], -16, -28.5, 1, "dirt2", ["dirt"], variant * 17 + 1);
      addSquareRockCourse(root, layers[1], -29.3, -49.7, 2, "stone", ["stone2", "stone3"], variant * 17 + 2);
      addSquareRockCourse(root, layers[2], -50.3, -62.7, 1, "stone2", ["stone", "stone3"], variant * 17 + 3);
      addSquareRockCourse(root, layers[3], -63.3, -77.7, 1, "stone3", ["stone2", "stone"], variant * 17 + 4);
      return root;
    }
    let disposed = false;
    function dispose() {
      if (disposed) return;
      disposed = true;
      for (const geometry of geometries.values()) geometry.dispose();
      geometries.clear();
      tileCache.clear();
      sodMaterial.dispose();
      for (const material of Object.values(materials)) material.dispose();
      for (const texture of textures) texture.dispose();
      textures.clear();
    }
    return { materials, createLanding, dispose };
  }
  var init_voxel_blocks = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/voxel-blocks.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/voxel-shores.js
  function hash2(x, z, s = 0) {
    const n = Math.sin(x * 91.7 + z * 173.31 + s * 41.21) * 43758.5453;
    return n - Math.floor(n);
  }
  function makeAtlas(T) {
    const size = 32, keys = Object.keys(surfaces), width = size * keys.length, data = new Uint8Array(width * size * 4);
    for (const [band, name] of keys.entries()) for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const cluster = hash2(Math.floor(x / 4), Math.floor(y / 3), band), speck = hash2(x, y, band);
      let shade = 0.98;
      if (name === "leaf") {
        const clump = hash2(Math.floor((x + 2) / 7), Math.floor((y + 1) / 6), band);
        shade = 0.48 + 0.24 * cluster + 0.23 * clump + (speck > 0.85 ? 0.14 : 0);
      } else if (name === "bark") shade = 0.81 + 0.16 * hash2(Math.floor(x / 3), Math.floor(y / 12), band);
      else if (name === "soil" || name === "shale") shade = 0.76 + 0.18 * cluster + 0.06 * hash2(Math.floor((x + y % 7) / 8), Math.floor(y / 7), 2);
      else if (name === "turf") shade = 0.86 + 0.11 * cluster + (speck > 0.93 ? 0.06 : 0);
      else shade = 0.94 + 0.055 * cluster + (speck > 0.96 ? 0.025 : 0);
      const offset = (y * width + band * size + x) * 4, value = Math.round(Math.min(1, shade) * 255);
      data.set([value, value, value, 255], offset);
    }
    const atlas = new T.DataTexture(data, width, size);
    atlas.magFilter = T.NearestFilter;
    atlas.minFilter = T.LinearMipmapLinearFilter;
    atlas.generateMipmaps = true;
    atlas.needsUpdate = true;
    return atlas;
  }
  function createVoxelShores(T, { routeCenter, obstructs, islandHarbors }) {
    const palette = Object.fromEntries(Object.entries(surfaces).map(([key, colors]) => [key, colors.map((c) => new T.Color(c))]));
    const atlas = makeAtlas(T), keys = Object.keys(surfaces);
    const material = new T.MeshStandardMaterial({ map: atlas, vertexColors: true, roughness: 0.92, metalness: 0 });
    const reflection = new T.ShaderMaterial({
      vertexColors: true,
      transparent: true,
      forceSinglePass: true,
      side: T.DoubleSide,
      depthWrite: false,
      uniforms: { time: { value: 0 }, waterY: { value: VOXEL_LAGOON_WATER_Y } },
      vertexShader: `uniform float time,waterY;varying float height;varying vec3 tint;varying vec2 point;
      void main(){vec3 p=position;height=p.y-waterY;point=p.xz;
        float spread=min(max(height,0.)*.046,3.8);
        p.x+=spread*sin(p.z*.078+height*.12+time*.64);p.z+=spread*sin(p.x*.059-height*.16+time*.48);
        p.y=waterY-height*.64;
        tint=mix(vec3(.018,.066,.092),color*vec3(.39,.49,.45),.55);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `uniform float time;varying float height;varying vec3 tint;varying vec2 point;
      void main(){if(height<.1)discard;
        float ripple=.5+.5*sin(dot(point,vec2(.052,.116))+height*.20+time*.6);
        float alpha=(.53+.31*ripple)*(1.-smoothstep(65.,137.,height));
        gl_FragColor=vec4(tint,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    });
    const growingMeshes = /* @__PURE__ */ new Set();
    const boxAt = (x, low, z, rx, high, rz) => new T.Box3(new T.Vector3(x - rx, low, z - rz), new T.Vector3(x + rx, high, z + rz));
    function populate(chunk, index, landmarks) {
      const positions = [], normals = [], colors = [], uv = [], indices = [], reflected = [], bounds = [], growth = [];
      let buildStage = 0;
      let nearWater = false;
      const cells = /* @__PURE__ */ new Map();
      const key = (gx, gz) => gx + "," + gz;
      const low = (index - 0.5) * CHUNK, high = low + CHUNK;
      const harbors = [...islandHarbors(index - 1), ...islandHarbors(index), ...islandHarbors(index + 1)];
      function heightAt(gx, gz) {
        const cacheKey = key(gx, gz);
        if (cells.has(cacheKey)) return cells.get(cacheKey);
        const x = gx * CELL, z = gz * CELL, axis2 = (x + z) * 0.5, lateral = (x - z) * 0.5 - routeCenter(axis2), side = lateral < 0 ? -1 : 1;
        const d = Math.abs(lateral), curve = Math.sin(axis2 / 142 + side * 1.2) * 31 + Math.cos(axis2 / 72 - side) * 12;
        let inland = d - (174 + curve + side * 9);
        for (const p of harbors) {
          const rim = Math.max(Math.abs(x - p.x) / (p.size * 122 + 36), Math.abs(z - p.z) / (p.size * 104 + 36));
          if (rim < 1) {
            inland = -32;
            break;
          }
          if (rim < 1.55) inland = Math.min(inland, (rim - 1) * 130 - 3);
        }
        let top = -38;
        if (inland > 0) {
          const rise = 13 + inland * 0.33 + 19 * Math.sin(axis2 / 128 + side * 0.8) + 9 * Math.sin(axis2 / 52 - side * 2);
          top = Math.max(-19, Math.min(88, Math.floor(rise / 12) * 12));
          if (d > 475) {
            const massif = Math.max(0, Math.sin(axis2 / 228 + side * 1.5) + 0.25);
            const setback = Math.max(0, Math.min(1, (d - 475) / 145));
            top += Math.floor(massif * setback * 12) * 22;
          }
          if (obstructs(boxAt(x, -36, z, CELL / 2 + 0.02, Math.max(1, top) + 1, CELL / 2 + 0.02))) top = -38;
        }
        const cell = { x, z, top, side, inland, far: d > 520 };
        cells.set(cacheKey, cell);
        return cell;
      }
      function quad(points, n, name, shade) {
        const base = positions.length / 3, color = palette[name][shade], i = keys.indexOf(name);
        const left = (i + 0.018) / keys.length, right2 = (i + 0.982) / keys.length;
        uv.push(left, 0.018, left, 0.982, right2, 0.982, right2, 0.018);
        for (const p of points) {
          positions.push(...p);
          normals.push(...n);
          colors.push(color.r, color.g, color.b);
          growth.push(buildStage);
        }
        indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
        if (nearWater && n[1] !== -1 && points.some((p) => p[1] > 0)) reflected.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
      function topFace(x0, x1, z0, z1, y, m, c) {
        quad([[x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0]], [0, 1, 0], m, c);
      }
      function sideFace(face, x0, x1, z0, z1, b, t, m, c) {
        if (t <= b) return;
        if (face === 0) quad([[x0, b, z0], [x0, b, z1], [x0, t, z1], [x0, t, z0]], [-1, 0, 0], m, c);
        if (face === 1) quad([[x1, b, z1], [x1, b, z0], [x1, t, z0], [x1, t, z1]], [1, 0, 0], m, c);
        if (face === 2) quad([[x1, b, z0], [x0, b, z0], [x0, t, z0], [x1, t, z0]], [0, 0, -1], m, c);
        if (face === 3) quad([[x0, b, z1], [x1, b, z1], [x1, t, z1], [x0, t, z1]], [0, 0, 1], m, c);
      }
      function solid(x, y, z, w, h, d, m, c) {
        const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, t = y + h;
        topFace(x0, x1, z0, z1, t, m, c);
        for (let f = 0; f < 4; f++) sideFace(f, x0, x1, z0, z1, y, t, m, c);
        quad([[x0, y, z1], [x0, y, z0], [x1, y, z0], [x1, y, z1]], [0, -1, 0], m, c);
      }
      function plantTree(x, y, z, gx, gz, distant, crownScale = 1) {
        const v = hash2(gx, gz, 11), h = 33 + Math.round(v * 24), w = (38 + v * 21) * crownScale;
        const previousStage = buildStage;
        buildStage = 2 + Math.floor(hash2(gx, gz, 41) * 14);
        const canopy = boxAt(x, y, z, w * 0.69, h + y + 31, w * 0.69);
        if (obstructs(canopy) || landmarks.some((p) => Math.abs(x - p.x) < 105 && Math.abs(z - p.z) < 89)) {
          buildStage = previousStage;
          return false;
        }
        bounds.push(canopy);
        solid(x, y, z, 9, h + 5, 10, "bark", 1);
        solid(x + 6, y + h * 0.58, z, 15, 7, 6, "bark", 0);
        solid(x - 2, y + h - 2, z, w, 19, w * 0.89, "leaf", 0);
        solid(x + w * 0.29, y + h + 5, z - w * 0.22, w * 0.64, 21, w * 0.63, "leaf", 1);
        solid(x - w * 0.3, y + h + 11, z + w * 0.13, w * 0.62, 14, w * 0.7, "leaf", 1);
        solid(x - 2, y + h + 17, z - w * 0.03, w * 0.7, 13, w * 0.71, "leaf", 2);
        if (distant) {
          buildStage = previousStage;
          return true;
        }
        for (const [dx, dz, level, tone] of [[-0.43, -0.33, 4, 0], [-0.43, 0.3, 9, 1], [0.38, 0.37, 2, 0], [0.32, -0.28, 20, 2], [0.04, 0.43, 8, 1]]) {
          solid(x + dx * w, y + h + level, z + dz * w, w * 0.31, 10, w * 0.29, "leaf", tone);
        }
        for (let k = 0; k < 3; k++) {
          const dx = (k - 1) * w * 0.29, dz = (k % 2 ? -0.41 : 0.41) * w;
          const drop = 8 + Math.floor(hash2(gx + k, gz, 18) * 6) * 4;
          solid(x + dx, y + h - drop + 2, z + dz, 2, drop, 2, "fern", 2);
          for (let j = 1; j < drop / 6; j++) solid(x + dx + (j % 2 ? 2 : -2), y + h - j * 6, z + dz, 4, 4, 3, "leaf", j % 3);
        }
        buildStage = previousStage;
        return true;
      }
      const offsets = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      const minX = Math.min(low + routeCenter(low), high + routeCenter(high)) - 785;
      const maxX = Math.max(low + routeCenter(low), high + routeCenter(high)) + 785;
      for (let gx = Math.floor(minX / CELL); gx <= Math.ceil(maxX / CELL); gx++) {
        const z0 = Math.ceil((2 * low - gx * CELL) / CELL), z1 = Math.ceil((2 * high - gx * CELL) / CELL);
        for (let gz = z0; gz < z1; gz++) {
          const { x, z, top, inland, far } = heightAt(gx, gz);
          if (top <= -36) continue;
          nearWater = inland < 97;
          const half = CELL / 2, x0 = x - half, x1 = x + half, z02 = z - half, z12 = z + half;
          const n = hash2(gx, gz, 13), shade = Math.floor(n * 3), sand = top < 18 || inland < 20;
          const grass = far && top > 170 ? "chalk" : sand ? "cream" : "turf";
          bounds.push(boxAt(x, -36, z, half, top, half));
          topFace(x0, x1, z02, z12, top, grass, shade);
          for (const [f, [dx, dz]] of offsets.entries()) {
            let lower = heightAt(gx + dx, gz + dz).top;
            if (lower >= top) continue;
            const soil = Math.max(10, Math.round((17 + n * 9) / 4) * 4), lip = 5 + Math.floor(n * 3);
            for (const [limit, m] of [[top - lip - soil, far ? "chalk" : "shale"], [top - lip, sand ? "cream" : "soil"], [top, grass]]) {
              if (lower < limit) {
                sideFace(f, x0, x1, z02, z12, lower, limit, m, shade);
                lower = limit;
              }
            }
          }
          const distant = inland > 200;
          if (!sand && top < 140 && hash2(gx, gz, 17) > (distant ? 0.95 : 0.9) && hash2(Math.floor(gx / 3), Math.floor(gz / 3), 7) > 0.43) plantTree(x, top, z, gx, gz, distant);
          else if (!sand && !distant && top < 140 && n > 0.74 && n < 0.81) {
            const tuft = boxAt(x, top, z, 7, top + 10, 4);
            if (!obstructs(tuft)) {
              bounds.push(tuft);
              for (let blade = 0; blade < 3; blade++) solid(x - 4 + blade * 4, top, z + blade % 2 * 2, 1.7, 5 + blade % 2 * 5, 2.2, "fern", blade);
            }
          }
        }
      }
      const axis = index * CHUNK, back = routeCenter(axis - CHUNK);
      nearWater = true;
      for (const [ax, az, side, scale] of [[158, -26, 1, 0.78], [-139, 192, -1, 0.8], [-171, -269, 1, 1.08]]) {
        for (const push of [0, 12, 26, 42]) {
          const x = axis + ax + back + side * push, z = axis + az - back - side * push;
          const gx = Math.round(x / CELL), gz = Math.round(z / CELL), base = heightAt(gx, gz).top;
          const w = 48 * scale, y = 28 + Math.floor(hash2(gx, gz, 21) * 3) * 5;
          if (base > 0 || landmarks.some((p) => Math.abs(p.x - x) < 110 && Math.abs(p.z - z) < 95)) break;
          const shape = boxAt(x, -32, z, w * 0.61, y + 3, w * 0.57);
          if (obstructs(shape) || !plantTree(x, y, z, gx, gz, false, 0.77 * scale)) continue;
          bounds.push(shape);
          solid(x, -32, z, w * 0.75, 34, w * 0.77, "shale", 0);
          solid(x, 2, z, w, 10, w * 0.92, "cream", 1);
          solid(x - 1, 12, z, w, Math.max(5, y - 18), w * 0.87, "soil", 1);
          solid(x - 1, y - 6, z, w * 1.04, 6, w * 0.92, "turf", 1);
          solid(x + side * w * 0.36, 1, z + w * 0.28, w * 0.36, 7, w * 0.31, "cream", 2);
          break;
        }
      }
      if (!positions.length) return;
      const geometry = new T.BufferGeometry();
      for (const [name, values, dim] of [["position", positions, 3], ["normal", normals, 3], ["color", colors, 3], ["uv", uv, 2]])
        geometry.setAttribute(name, new T.Float32BufferAttribute(values, dim));
      const sorted = (list) => {
        const tris = [];
        for (let i = 0; i < list.length; i += 3) tris.push(list.slice(i, i + 3));
        tris.sort((a, b) => growth[a[0]] - growth[b[0]]);
        return tris.flat();
      };
      const staged = sorted(indices), stagedReflected = sorted(reflected);
      const counts = (list) => Array.from({ length: 16 }, (_, stage) => {
        let end = 0;
        for (let i = 0; i < list.length; i += 3) if (growth[list[i]] <= stage) end = i + 3;
        return end;
      });
      geometry.setIndex(staged);
      geometry.setDrawRange(0, counts(staged)[0]);
      geometry.computeBoundingSphere();
      const bank = new T.Mesh(geometry, material);
      bank.name = "voxel-terraced-shores";
      bank.userData.noBatch = true;
      bank.userData.growthCounts = counts(staged);
      growingMeshes.add(bank);
      bank.userData.ownedGeometry = true;
      bank.userData.voxelOccupiedBounds = bounds;
      bank.castShadow = bank.receiveShadow = true;
      chunk.add(bank);
      if (reflected.length) {
        const g = new T.BufferGeometry();
        g.setAttribute("position", geometry.attributes.position);
        g.setAttribute("color", geometry.attributes.color);
        g.setIndex(stagedReflected);
        g.setDrawRange(0, counts(stagedReflected)[0]);
        const mirrored = new T.Mesh(g, reflection);
        mirrored.name = "voxel-shore-reflections";
        mirrored.userData.growthCounts = counts(stagedReflected);
        growingMeshes.add(mirrored);
        mirrored.frustumCulled = false;
        mirrored.renderOrder = 1;
        mirrored.userData.ownedGeometry = true;
        mirrored.userData.voxelReflection = true;
        chunk.add(mirrored);
      }
    }
    return { populate, update(time, hops = 0) {
      reflection.uniforms.time.value = time;
      const stage = Math.min(15, Math.max(0, Math.floor(hops)));
      for (const mesh of growingMeshes) {
        let owner = mesh;
        while (owner.parent) owner = owner.parent;
        if (!owner.isScene) {
          growingMeshes.delete(mesh);
          continue;
        }
        mesh.geometry.setDrawRange(0, mesh.userData.growthCounts[stage]);
      }
    }, dispose() {
      growingMeshes.clear();
      material.dispose();
      reflection.dispose();
      atlas.dispose();
    } };
  }
  function createVoxelHorizon(T, scene, routeCenter) {
    const skyGeometry = new T.SphereGeometry(9e3, 28, 14);
    const skyMaterial = new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
      vertexShader: `varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w*.99999;}`,
      fragmentShader: `varying vec3 ray;
      ${lagoonSkySource}
      void main(){gl_FragColor=vec4(lagoonSky(normalize(ray)),1.);}`
    });
    const sky = new T.Mesh(skyGeometry, skyMaterial);
    sky.name = "voxel-valley-sky";
    sky.visible = false;
    sky.frustumCulled = false;
    sky.renderOrder = -100;
    scene.add(sky);
    const cliffMaterial = new T.MeshLambertMaterial({ vertexColors: true });
    let ridge = null;
    function setRoute(route) {
      if (ridge) {
        ridge.geometry.dispose();
        ridge.removeFromParent();
        ridge = null;
      }
      if (!route?.length) return;
      const last = route[route.length - 1], lastAxis = ((last.baseX ?? last.x) + (last.baseZ ?? last.z)) * 0.5;
      const step = 75, lo = -550, hi = Math.ceil((lastAxis + 2250) / step) * step;
      const heights = /* @__PURE__ */ new Map(), col = (x, z) => x + "," + z;
      for (let gx = Math.floor((lo - 1200) / step); gx <= Math.ceil((hi + 1200) / step); gx++) {
        for (let gz = Math.ceil(2 * lo / step - gx); gz < 2 * hi / step - gx; gz++) {
          const x = gx * step, z = gz * step, axis = (x + z) / 2, across = (x - z) / 2 - routeCenter(axis), s = Math.sign(across);
          const d = Math.abs(across), edge = 590 + 65 * Math.sin(axis / 260 + s * 1.7);
          if (d < edge || d > edge + 295) continue;
          const reach = Math.min(1, (d - edge + 22) / 140), peak = Math.max(0, Math.cos(axis / 274 + s * 0.85) + 0.24 * Math.sin(axis / 91 + s));
          const h = 50 + Math.round((100 + reach * (45 + 300 * peak) + hash2(gx, gz, 40) * 24) / 22) * 22;
          heights.set(col(gx, gz), { gx, gz, h });
        }
      }
      const positions = [], normals = [], colors = [], indices = [];
      const stone = ["#889a9b", "#a6afa8", "#9fa7a0", "#b2b6aa"].map((c) => new T.Color(c));
      const cap = ["#a0af83", "#a6b38d", "#93a581"].map((c) => new T.Color(c));
      function face(c, n, points) {
        const i = positions.length / 3;
        for (const p of points) {
          positions.push(...p);
          normals.push(...n);
          colors.push(c.r, c.g, c.b);
        }
        indices.push(i, i + 1, i + 2, i, i + 2, i + 3);
      }
      for (const { gx, gz, h } of heights.values()) {
        const x = gx * step, z = gz * step, a = x - step / 2, b = x + step / 2, c = z - step / 2, d = z + step / 2;
        face(cap[Math.floor(hash2(gx, gz, 7) * cap.length)], [0, 1, 0], [[a, h, c], [a, h, d], [b, h, d], [b, h, c]]);
        for (const [dx, dz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          const y = heights.get(col(gx + dx, gz + dz))?.h ?? -36;
          if (y >= h) continue;
          const tone = stone[Math.floor(hash2(gx + dx, gz + dz, 19) * stone.length)];
          const points = dx === -1 ? [[a, y, c], [a, y, d], [a, h, d], [a, h, c]] : dx === 1 ? [[b, y, d], [b, y, c], [b, h, c], [b, h, d]] : dz === -1 ? [[b, y, c], [a, y, c], [a, h, c], [b, h, c]] : [[a, y, d], [b, y, d], [b, h, d], [a, h, d]];
          face(tone, [dx, 0, dz], points);
        }
      }
      const geometry = new T.BufferGeometry();
      for (const [k, v] of [["position", positions], ["normal", normals], ["color", colors]]) geometry.setAttribute(k, new T.Float32BufferAttribute(v, 3));
      geometry.setIndex(indices);
      geometry.computeBoundingSphere();
      ridge = new T.Mesh(geometry, cliffMaterial);
      ridge.name = "voxel-distant-bluffs";
      ridge.visible = false;
      scene.add(ridge);
    }
    function update(enabled, camera) {
      sky.visible = enabled;
      if (ridge) ridge.visible = enabled;
      if (enabled && camera) sky.position.copy(camera.position);
    }
    function dispose() {
      sky.removeFromParent();
      skyGeometry.dispose();
      skyMaterial.dispose();
      setRoute([]);
      cliffMaterial.dispose();
    }
    return { setRoute, update, dispose };
  }
  var CELL, CHUNK, surfaces;
  var init_voxel_shores = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/voxel-shores.js"() {
      init_voxel_lagoon();
      CELL = 32;
      CHUNK = 405;
      surfaces = {
        shale: ["#657784", "#82959c", "#72858f"],
        cream: ["#dab789", "#e7c89b", "#d1ad7e"],
        soil: ["#805a3d", "#946645", "#a7754c"],
        turf: ["#8da34e", "#a7b95f", "#9aaf51"],
        bark: ["#67503a", "#826143", "#77553c"],
        leaf: ["#577d3e", "#72994a", "#8ca450"],
        fern: ["#91aa43", "#a3b85c", "#6c9040"],
        chalk: ["#a4b0ac", "#acb4aa", "#c3c2b0"]
      };
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/world-voxel.js
  var world_voxel_exports = {};
  __export(world_voxel_exports, {
    createVoxelKit: () => createVoxelKit
  });
  function createVoxelKit(THREE2, scene) {
    let kit;
    const get = () => kit ?? (kit = buildVoxelKit(THREE2, scene));
    return {
      setRoute(route, buildTower) {
        get().setRoute(route, buildTower);
      },
      populate(chunk, index) {
        get().populate(chunk, index);
      },
      createLanding(shape, variant) {
        return get().createLanding(shape, variant);
      },
      update(time, enabled, camera, platforms, tower, finale) {
        if (enabled) get();
        kit?.update(time, enabled, camera, platforms, tower, finale);
      },
      towerTip() {
        return kit?.towerTip();
      },
      dispose() {
        kit?.dispose();
        kit = void 0;
      }
    };
  }
  function buildVoxelKit(THREE2, scene) {
    const geometry = new THREE2.BoxGeometry(1, 1, 1);
    const { setRoute: reserveRoute, routeCenter, clearRoute, obstructs } = createRouteClearance(THREE2, { margin: 66, sightPadding: 70 });
    const blocks = createVoxelBlocks(THREE2), M = blocks.materials;
    const lagoon = createVoxelLagoon(THREE2, scene);
    const shores = createVoxelShores(THREE2, { routeCenter, obstructs, islandHarbors });
    const horizon = createVoxelHorizon(THREE2, scene, routeCenter);
    const rand = (a, b = 0) => {
      const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };
    const vec = (x, y, z) => new THREE2.Vector3(x, y, z);
    const box = (parent, material, x, y, z, w, h, d, rotation = 0) => {
      if (parent.userData.voxelBatches) {
        const dummy = new THREE2.Object3D();
        dummy.position.set(x, y, z);
        dummy.scale.set(w, h, d);
        dummy.rotation.y = rotation;
        dummy.updateMatrix();
        const batches = parent.userData.voxelBatches;
        if (!batches.has(material)) batches.set(material, []);
        batches.get(material).push(dummy.matrix.clone());
        return null;
      }
      const m = new THREE2.Mesh(geometry, material);
      m.position.set(x, y, z);
      m.scale.set(w, h, d);
      m.rotation.y = rotation;
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    const group = (parent, x = 0, y = 0, z = 0) => {
      const g = new THREE2.Group();
      g.position.set(x, y, z);
      g.userData.voxelBatches = /* @__PURE__ */ new Map();
      parent.add(g);
      return g;
    };
    function finalize(node) {
      for (const child of [...node.children]) finalize(child);
      const batches = node.userData.voxelBatches;
      if (!batches) return;
      for (const [material, matrices] of batches) {
        const instances = new THREE2.InstancedMesh(geometry, material, matrices.length);
        matrices.forEach((matrix, i) => instances.setMatrixAt(i, matrix));
        instances.instanceMatrix.needsUpdate = true;
        instances.castShadow = true;
        instances.receiveShadow = true;
        instances.userData.voxelStaticBatch = true;
        instances.computeBoundingBox();
        instances.computeBoundingSphere();
        node.add(instances);
      }
      delete node.userData.voxelBatches;
    }
    function compactStaticInstances(chunk) {
      chunk.updateMatrixWorld(true);
      const sources = [];
      chunk.traverse((node) => {
        if (!node.isInstancedMesh || !node.userData.voxelStaticBatch) return;
        for (let p = node.parent; p && p !== chunk; p = p.parent) if (p.userData.noBatch) return;
        sources.push(node);
      });
      if (!sources.length) return;
      const markers = [];
      chunk.traverse((node) => {
        if (node.userData.voxelPalace) markers.push(node);
      });
      markers.forEach((node) => {
        node.updateWorldMatrix(true, true);
        node.userData.voxelAuditBounds = new THREE2.Box3().setFromObject(node);
      });
      const buckets = /* @__PURE__ */ new Map(), chunkInverse = chunk.matrixWorld.clone().invert(), worldMatrix = new THREE2.Matrix4(), instanceMatrix = new THREE2.Matrix4(), localMatrix = new THREE2.Matrix4();
      for (const source of sources) {
        const key = source.geometry.id + ":" + source.material.id;
        if (!buckets.has(key)) buckets.set(key, { geometry: source.geometry, material: source.material, matrices: [], castShadow: false, receiveShadow: false });
        const bucket = buckets.get(key);
        if (!bucket.castShadow) bucket.castShadow = source.castShadow;
        if (!bucket.receiveShadow) bucket.receiveShadow = source.receiveShadow;
        for (let i = 0; i < source.count; i++) {
          source.getMatrixAt(i, instanceMatrix);
          worldMatrix.multiplyMatrices(source.matrixWorld, instanceMatrix);
          localMatrix.multiplyMatrices(chunkInverse, worldMatrix);
          bucket.matrices.push(localMatrix.clone());
        }
      }
      sources.forEach((source) => {
        source.dispose();
        source.removeFromParent();
      });
      for (const { geometry: geometry2, material, matrices, castShadow, receiveShadow } of buckets.values()) {
        const batch = new THREE2.InstancedMesh(geometry2, material, matrices.length);
        matrices.forEach((matrix, i) => batch.setMatrixAt(i, matrix));
        batch.instanceMatrix.needsUpdate = true;
        batch.castShadow = castShadow;
        batch.receiveShadow = receiveShadow;
        batch.userData.voxelChunkBatch = true;
        batch.computeBoundingBox();
        batch.computeBoundingSphere();
        chunk.add(batch);
      }
    }
    const harbors = /* @__PURE__ */ new Map();
    const growthParts = /* @__PURE__ */ new Set();
    let growthHops = 0, growthAt = 0, growthStars = 0;
    function construction(part, stage) {
      part.userData.noBatch = true;
      part.userData.buildStage = stage;
      part.userData.buildRestY = part.position.y;
      growthParts.add(part);
      return part;
    }
    function updateConstruction(time, hops, stars) {
      const count = Math.max(0, Math.floor(Number(hops) || 0));
      if (count !== growthHops) {
        growthAt = time;
        growthHops = count;
      }
      growthStars = Math.max(0, Math.floor(Number(stars) || 0));
      for (const part of growthParts) {
        let owner = part;
        while (owner.parent) owner = owner.parent;
        if (!owner.isScene) {
          growthParts.delete(part);
          continue;
        }
        const stage = part.userData.buildStage;
        const revealed = stage <= count;
        part.visible = revealed;
        const entering = revealed && stage === count && count > 0;
        const k = entering ? Math.min(1, Math.max(0, (time - growthAt) / 0.65)) : 1;
        part.position.y = part.userData.buildRestY + (entering ? 24 * (1 - k) * (1 - k) : 0);
      }
    }
    function islandHarbors(index) {
      if (harbors.has(index)) return harbors.get(index);
      const axis = index * 405, o = routeCenter(axis), centers = [];
      for (const side of [-1, 1]) {
        const sites = [[100 + side * 60, 236 + rand(index, side) * 12, 0.72]];
        if ((index + side) % 2 === 0) sites.push([280 + side * 60, 265, 0.68]);
        for (const [advance, lateral, size] of sites) {
          let x = axis + advance + o + side * lateral, z = axis + advance - o - side * lateral;
          const test = new THREE2.Box3(new THREE2.Vector3(x - 121 * size, -60, z - 103 * size), new THREE2.Vector3(x + 121 * size, 334, z + 103 * size));
          for (let i = 0; i < 12 && obstructs(test); i++) {
            x += side * 28;
            z -= side * 28;
            test.translate(new THREE2.Vector3(side * 28, 0, -side * 28));
          }
          centers.push({ x, z, size });
        }
      }
      harbors.set(index, centers);
      return centers;
    }
    const site = new THREE2.Group();
    site.name = "star-pavilion-site";
    scene.add(site);
    let storeys = [], siteChunk = null;
    function clearSite() {
      site.traverse((node) => {
        if (node.isInstancedMesh) node.dispose();
      });
      site.clear();
      storeys = [];
      siteChunk = null;
      site.visible = false;
    }
    function setRoute(route, buildTower) {
      reserveRoute(route || []);
      lagoon.setRoute(route);
      horizon.setRoute(route);
      harbors.clear();
      clearSite();
      growthParts.clear();
      growthHops = 0;
      growthAt = 0;
      growthStars = 0;
      if (!buildTower || !route?.[7]) return;
      const mid = route[7];
      siteChunk = Math.floor((mid.x + mid.z) / 810);
      const axis = siteChunk * 405, offset = routeCenter(axis), lateral = 236 + rand(siteChunk, 1) * 12;
      island(site, axis + 160 + offset + lateral, axis + 160 - offset - lateral, siteChunk * 71 + 1, 0.72, 1, true);
      clearRoute(site);
      if (site.children.length) {
        const frame = storeys[0].parent;
        for (const part of storeys) part.removeFromParent();
        compactStaticInstances(site);
        frame.add(...storeys);
        for (const part of storeys) compactStaticInstances(part);
      }
    }
    function island(parent, x, z, seed, size = 0.72, side = 1, buildTower = false) {
      const g = group(parent, x, 70, z);
      g.scale.set(size, 1, size);
      g.userData.clearanceUnit = true;
      g.userData.clearanceSide = side;
      g.userData.voxelIsland = true;
      const layers = [
        [-111, 36, 196, 162, M.stone3, M.stone],
        [-82, 23, 212, 180, M.stone, M.stone2],
        [-61, 19, 227, 192, M.dirt, M.dirt2],
        [-45, 13, 240, 204, M.grass, M.grass2]
      ];
      for (const [cy, h, w, d, base, alternate] of layers) {
        box(g, base, 0, cy, 0, w, h, d);
        const top = base === M.grass;
        for (const sign of [-1, 1]) for (let i = 0; i < 8; i++) {
          if (rand(seed + cy, i + sign) > 0.51) {
            const size2 = w / 8;
            box(g, alternate, (i - 3.5) * size2, cy - 0.6, sign * d / 2, size2 - 0.55, h - 0.8, 1.5);
          }
          if (rand(seed + cy + 8, i - sign) > 0.53) {
            const size2 = d / 8;
            box(g, alternate, sign * w / 2, cy - 0.6, (i - 3.5) * size2, 1.5, h - 0.8, size2 - 0.55);
          }
          if (top && i % 3 === 0) box(g, M.grass2, (i - 3.5) * w / 8, cy - h / 2, sign * (d / 2 - 0.5), w / 8, 6, 3);
        }
      }
      for (let i = 0; i < 14; i++) {
        const px = (rand(i, seed + 4) - 0.5) * 218, pz = (rand(i, seed + 8) - 0.5) * 180;
        if (Math.abs(px) < 76 && Math.abs(pz) < 63) continue;
        box(g, M.leaf2, px, -35, pz, 3, 7, 3);
      }
      const frame = group(g, 0, -38, 0);
      frame.scale.set(1.12, 1, 1.12);
      frame.userData.voxelPalace = true;
      let partIndex = 0;
      const nextStorey = () => {
        const part = group(frame);
        partIndex++;
        part.name = "growing-pavilion-part-" + partIndex;
        construction(part, [0, 1, 4, 8][partIndex - 1] ?? 12);
        if (buildTower) storeys.push(part);
        return part;
      };
      let b = nextStorey();
      box(b, M.stone2, 0, 1, 0, 148, 6, 126);
      b = nextStorey();
      const walls = construction(group(b), 2), windows = construction(group(b), 3);
      box(walls, M.wood, 0, 30, 0, 94, 52, 76);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        box(b, M.red, sx * 53, 29, sz * 42, 10, 62, 10);
        box(b, M.gold, sx * 53, 61, sz * 42, 14, 4, 14);
      }
      for (const sz of [-1, 1]) {
        box(walls, M.red2, 0, 34, sz * 40, 75, 42, 5);
        for (let i = -3; i <= 3; i++) box(windows, M.gold, i * 10, 36, sz * 44, 2.5, 35, 1.5);
        box(windows, M.gold, 0, 10, sz * 44, 78, 4, 7);
      }
      b = nextStorey();
      box(b, M.roof3, 0, 56, 0, 155, 5, 123);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        box(b, M.red, sx * 51, 51, sz * 44, 19, 5, 11);
        box(b, M.wood, sx * 56, 54, sz * 46, 22, 4, 15);
        box(b, M.red2, sx * 59, 56, sz * 49, 23, 3, 17);
      }
      box(b, M.red, 0, 103, 0, 50, 26, 42);
      box(b, M.wood, 0, 110, 0, 62, 4, 54);
      for (let row = 0; row < 7; row++) {
        const w = 162 - row * 16, d = 130 - row * 14, y = 61 + row * 5;
        box(b, row % 2 ? M.roof2 : M.roof, 0, y, 0, w, 6, d);
        for (const side2 of [-1, 1]) {
          for (let j = -Math.floor((w / 2 - 4) / 10); j <= Math.floor((w / 2 - 4) / 10); j++) box(b, M.roof2, j * 10, y + 2, side2 * (d / 2 - 3), 3, 3.4, 6);
          for (const corner of [-1, 1]) box(b, M.gold, corner * (w / 2 - 3), y + 4, side2 * (d / 2 - 3), 6, 4, 7);
          box(b, M.gold, side2 * (w / 2 - 4), y + 3, 0, 8, 5, 12);
        }
      }
      b = nextStorey();
      box(b, M.wood, 0, 115, 0, 78, 4, 63);
      for (const [base, ratio] of [[116, 0.76], [204, 0.52]]) {
        const tier = group(b, 0, base, 0);
        construction(tier, base === 116 ? 8 : 9);
        tier.scale.set(ratio, 1, ratio);
        box(tier, M.stone2, 0, 1, 0, 118, 5, 96);
        box(tier, M.wood, 0, 23, 0, 78, 40, 62);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          box(tier, M.red, sx * 43, 22, sz * 34, 8, 48, 8);
          box(tier, M.gold, sx * 43, 46, sz * 34, 12, 3, 12);
        }
        for (const sz of [-1, 1]) {
          box(tier, M.red2, 0, 27, sz * 33, 61, 31, 5);
          for (let i = -2; i <= 2; i++) box(tier, M.gold, i * 11, 28, sz * 36, 2, 26, 1.5);
        }
        box(tier, M.roof3, 0, 47, 0, 129, 4, 98);
        for (let row = 0; row < 6; row++) {
          const w = 132 - row * 14, d = 101 - row * 11, y = 51 + row * 5;
          box(tier, row % 2 ? M.roof2 : M.roof, 0, y, 0, w, 5, d);
          for (const side2 of [-1, 1]) {
            for (let i = -Math.floor((w / 2 - 3) / 10); i <= Math.floor((w / 2 - 3) / 10); i++) box(tier, M.roof2, i * 10, y + 1.6, side2 * (d / 2 - 2), 3, 2.7, 5);
            for (const corner of [-1, 1]) box(tier, M.gold, corner * (w / 2 - 2), y + 3, side2 * (d / 2 - 2), 5, 4, 5);
            box(tier, M.gold, side2 * (w / 2 - 3), y + 2, 0, 7, 4, 10);
          }
        }
        if (base === 116) box(tier, M.red, 0, 82, 0, 48, 13, 39);
        else {
          const finial = construction(group(tier), 10);
          box(finial, M.gold, 0, 82, 0, 8, 10, 8);
          box(finial, M.gold2, 0, 91, 0, 4, 12, 4);
        }
      }
      if (buildTower) {
        for (const cx of [-1, 1]) for (const cz of [-1, 1]) {
          const mini = construction(group(frame, cx * 56, 114, cz * 44), 8);
          box(mini, M.stone2, 0, 2, 0, 22, 6, 20);
          box(mini, M.red2, 0, 14, 0, 14, 18, 14);
          box(mini, M.roof, 0, 25, 0, 24, 5, 24);
          box(mini, M.roof2, 0, 30, 0, 16, 4, 16);
          box(mini, M.gold2, 0, 36, 0, 4, 9, 4);
        }
      }
      const annex = group(g, 48, -32, 17);
      annex.scale.set(0.9, 0.86, 0.9);
      annex.userData.voxelAnnex = true;
      box(annex, M.stone2, 0, 0, 0, 78, 5, 61);
      box(annex, M.red, 0, 19, 0, 56, 32, 43);
      for (const side2 of [-1, 1]) {
        box(annex, M.wood, side2 * 24, 19, 22, 4, 34, 4);
        box(annex, M.gold, side2 * 24, 38, 22, 7, 3, 7);
      }
      const annexRoof = construction(group(annex), 6);
      for (let row = 0; row < 5; row++) box(annexRoof, row % 2 ? M.roof2 : M.roof, 0, 39 + row * 4, 0, 94 - row * 13, 5, 75 - row * 10);
      box(annexRoof, M.gold, 0, 59, 0, 4, 11, 4);
      construction(annex, 5);
      for (let side2 = -1; side2 <= 1; side2 += 2) {
        const lantern = group(g, side2 * 88, 12, 48);
        construction(lantern, 11);
        box(lantern, M.wood, 0, 0, 0, 9, 19, 9);
        box(lantern, M.lamp, 0, 0, 0, 6, 12, 6);
        box(lantern, M.gold, 0, 11, 0, 13, 3, 13);
        box(lantern, M.gold, 0, -11, 0, 12, 3, 12);
      }
      const dragon = group(g);
      dragon.userData.voxelDragon = true;
      construction(dragon, 14);
      for (let i = 0; i < 16; i++) {
        const a = i / 15 * Math.PI * 1.62 + 0.2, r = 93 - i * 1.15;
        const x2 = Math.cos(a) * r, z2 = Math.sin(a) * r;
        box(dragon, i % 3 ? M.gold : M.gold2, x2, 101 + Math.sin(a * 2) * 7, z2, 14, 11, 13, a);
        if (i % 3 === 0) {
          box(dragon, M.white, x2 + 3, 111, z2 + 7, 5, 6, 5, a);
          box(dragon, M.gold2, x2, 117, z2, 5, 13, 5);
        }
      }
      const head = group(dragon, -25, 114, 94);
      construction(head, 15);
      head.userData.voxelDragonHead = true;
      box(head, M.gold2, 0, 0, 0, 27, 18, 23);
      box(head, M.gold, 0, -8, 7, 23, 7, 20);
      for (const side2 of [-1, 1]) {
        box(head, M.gold, side2 * 11, 8, -5, 7, 10, 7);
        box(head, M.white, side2 * 9, 4, 11, 4, 5, 3);
        box(head, M.gold2, side2 * 12, 17, -11, 4, 15, 4);
        box(head, M.gold, side2 * 20, 0, 14, 15, 3, 3, 0.2 * side2);
        box(head, M.gold, side2 * 25, -3, 18, 13, 2, 2, 0.3 * side2);
      }
      for (let i = -2; i <= 2; i++) box(head, M.gold, i * 5, -12, 9, 3, 7, 3);
      for (let j = 0; j < 3; j++) {
        const cloud = group(g, -70 + j * 67, -1, 75 + j % 2 * 11);
        construction(cloud, 12 + j);
        for (let i = 0; i < 5; i++) box(cloud, M.white, (i - 2) * 12, i % 2 * 5, 0, 17, 10, 13);
        box(cloud, M.white, 0, 7, 0, 18, 9, 13);
      }
      finalize(g);
      return g;
    }
    function bridge(parent, a, b, seed) {
      const start = vec(a.x, -12, a.z), end = vec(b.x, -12, b.z), delta = end.clone().sub(start), len = delta.length(), angle = Math.atan2(-delta.z, delta.x);
      const count = Math.ceil(len / 21), g = group(parent, (start.x + end.x) / 2, 0, (start.z + end.z) / 2);
      g.userData.clearanceUnit = true;
      g.userData.voxelBridge = true;
      g.userData.bridgeStart = a;
      g.userData.bridgeEnd = b;
      g.rotation.y = angle;
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count, y = 41 + Math.sin(t * Math.PI) * 14, x = (t - 0.5) * len;
        box(g, i % 3 === 0 ? M.gold : M.red2, x, y, 0, 22, 7, 35);
        for (const side of [-1, 1]) {
          box(g, M.wood, x, y + 13, side * 20, 3, 20, 3);
          box(g, M.gold, x, y + 25, side * 20, 10, 3, 4);
        }
      }
      construction(g, 7);
      finalize(g);
      return g;
    }
    function populate(chunk, index) {
      const axis = index * 405, o = routeCenter(axis), bridges = [];
      const at = (side, advance, lateral) => ({ x: axis + advance + o + side * lateral, z: axis + advance - o - side * lateral });
      for (const side of [-1, 1]) {
        const p = at(side, 100 + side * 60, 236 + rand(index, side) * 12);
        const pIsland = index === siteChunk && side === 1 ? site.children[0] : island(chunk, p.x, p.z, index * 71 + side, 0.72, side);
        if (!pIsland) continue;
        pIsland.userData.voxelIslandSide = side;
        if ((index + side) % 2 === 0) {
          const q = at(side, 280 + side * 60, 265), qIsland = island(chunk, q.x, q.z, index * 53 + side + 7, 0.68, side);
          qIsland.userData.voxelIslandSide = side;
          bridges.push({ pIsland, qIsland, seed: index });
        }
        const lanternAt = at(side, 300, 270);
        const lamp = group(chunk, lanternAt.x, -2, lanternAt.z);
        lamp.userData.clearanceUnit = true;
        lamp.userData.clearanceSide = side;
        construction(lamp, 11);
        box(lamp, M.wood, 0, 0, 0, 12, 19, 12);
        box(lamp, M.lamp, 0, 0, 0, 8, 12, 8);
        box(lamp, M.gold, 0, 12, 0, 17, 3, 17);
        finalize(lamp);
      }
      clearRoute(chunk);
      const landmarks = chunk.children.filter((n) => n.userData.voxelIsland).map((n) => n.position);
      shores.populate(chunk, index, landmarks);
      for (const pair of bridges) {
        if (!pair.pIsland.parent || !pair.qIsland.parent) continue;
        const p = pair.pIsland.getWorldPosition(new THREE2.Vector3()), q = pair.qIsland.getWorldPosition(new THREE2.Vector3());
        bridge(chunk, { x: p.x, z: p.z }, { x: q.x, z: q.z }, pair.seed);
      }
      compactStaticInstances(chunk);
    }
    const tip = new THREE2.Vector3();
    let visibleStoreys = 0;
    function towerTip() {
      if (!site.visible || !storeys.length) return null;
      tip.set(0, [4, 4, 65, 115, 298][visibleStoreys], 0);
      storeys[0].parent.localToWorld(tip);
      return { x: tip.z, z: tip.x, h: tip.y };
    }
    let relayBeacon = null;
    function update(time, enabled, camera, platforms, tower, finale) {
      lagoon.update(time, enabled, camera, platforms);
      horizon.update(enabled, camera);
      site.visible = Boolean(enabled && site.children.length);
      if (relayBeacon) relayBeacon.visible = Boolean(enabled && finale?.kind === "relay-handoff");
      if (!enabled) return;
      shores.update(time, tower?.hops || 0);
      updateConstruction(time, tower?.hops || 0, tower?.count || 0);
      visibleStoreys = storeys.filter((part) => part.visible).length;
      if (finale?.kind === "relay-handoff" && site.children.length) {
        if (!relayBeacon) {
          const tipPos = towerTip();
          if (tipPos) {
            const beaconMat = new THREE2.MeshBasicMaterial({ color: "#ffe184", transparent: true, opacity: 0.42, depthWrite: false, side: THREE2.DoubleSide });
            relayBeacon = new THREE2.Mesh(new THREE2.CylinderGeometry(8, 22, 620, 16, 1, true), beaconMat);
            relayBeacon.position.set(tipPos.z, tipPos.h + 290, tipPos.x);
            scene.add(relayBeacon);
          }
        }
        if (relayBeacon) {
          relayBeacon.visible = true;
          relayBeacon.rotation.y = time * 1.4;
        }
      }
    }
    function dispose() {
      clearSite();
      site.removeFromParent();
      lagoon.dispose();
      shores.dispose();
      horizon.dispose();
      blocks.dispose();
      geometry.dispose();
    }
    return { setRoute, populate, createLanding: blocks.createLanding, update, towerTip, dispose };
  }
  var init_world_voxel = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/world-voxel.js"() {
      init_voxel_lagoon();
      init_voxel_blocks();
      init_voxel_shores();
      init_world_clearance();
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/voxel-whale.js
  var voxel_whale_exports = {};
  __export(voxel_whale_exports, {
    createVoxelWhale: () => createVoxelWhale
  });
  function playerMaterial(THREE2, source) {
    const material = source.clone();
    material.onBeforeCompile = (shader) => {
      const declarations = [];
      for (const [name, hex] of Object.entries(playerPalette)) {
        shader.uniforms[name] = { value: new THREE2.Color(hex) };
        declarations.push("uniform vec3 " + name + ";");
      }
      shader.fragmentShader = declarations.join("\n") + "\n" + shader.fragmentShader.replace(
        "#include <tonemapping_fragment>",
        `#include <tonemapping_fragment>
      // Classify the original pigment before lighting. Read the lit result
      // after tone mapping, still in linear RGB, to keep facets and normals.
      vec3 pigment = diffuseColor.rgb;
      float bluePigment = smoothstep(0.025, 0.12, min(pigment.g, pigment.b) - pigment.r);
      float heart = smoothstep(0.23, 0.52, (pigment.b - pigment.g) / max(pigment.g, 0.02));
      float shade = sqrt(max(0.0, dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722))));
      vec3 shadow = mix(skinShadow, heartShadow, heart);
      vec3 midtone = mix(skinMid, heartMid, heart);
      vec3 highlight = mix(skinLight, heartLight, heart);
      vec3 litBlue = mix(shadow, midtone, smoothstep(0.18, 0.51, shade));
      litBlue = mix(litBlue, highlight, smoothstep(0.54, 0.91, shade));
      float spread = max(max(pigment.r, pigment.g), pigment.b) - min(min(pigment.r, pigment.g), pigment.b);
      float belly = (1.0 - smoothstep(0.07, 0.22, spread)) * smoothstep(0.19, 0.48, pigment.g);
      float cheek = smoothstep(0.05, 0.18, pigment.r - max(pigment.g, pigment.b)) * smoothstep(0.13, 0.35, pigment.g);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, bellyLight, belly * 0.43);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, cheekPink * (0.65 + 0.45 * shade), cheek * 0.90);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, litBlue, bluePigment);`
      );
    };
    return material;
  }
  function createVoxelWhale(THREE2, scene, library) {
    const actor = new THREE2.Group();
    actor.name = "jingjing-voxel-player";
    actor.visible = false;
    actor.rotation.y = facingYaw;
    scene.add(actor);
    const materials = /* @__PURE__ */ new Map();
    let pending2, disposed = false;
    function prepare() {
      if (!pending2) {
        pending2 = library.load(modelUrl).then((template) => {
          if (disposed) return;
          const figure = template.clone(true);
          const bounds = new THREE2.Box3().setFromObject(figure);
          const center = bounds.getCenter(new THREE2.Vector3());
          const scale = standingHeight / (bounds.max.y - bounds.min.y);
          figure.scale.setScalar(scale);
          figure.position.set(-center.x, -bounds.min.y, -center.z).multiplyScalar(scale);
          figure.traverse((part) => {
            if (!part.isMesh) return;
            const source = part.material;
            if (!materials.has(source)) materials.set(source, playerMaterial(THREE2, source));
            part.material = materials.get(source);
            part.castShadow = part.receiveShadow = true;
          });
          actor.add(figure);
        }).catch((error) => {
          pending2 = void 0;
          throw error;
        });
      }
      return pending2;
    }
    function update({ visible = false, x = 0, y = 0, z = 0, scaleX = 1, scaleY = 1 } = {}) {
      actor.visible = visible && actor.children.length > 0;
      if (visible) {
        actor.position.set(x, y, z);
        actor.scale.set(scaleX, scaleY, scaleX);
      }
    }
    function dispose() {
      if (disposed) return;
      disposed = true;
      actor.removeFromParent();
      actor.clear();
      for (const material of materials.values()) material.dispose();
      materials.clear();
      if (pending2) library.release(modelUrl);
    }
    return { prepare, update, dispose };
  }
  var modelUrl, standingHeight, facingYaw, playerPalette;
  var init_voxel_whale = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/voxel-whale.js"() {
      modelUrl = host.resource("./models/voxel-whale.glb");
      standingHeight = 129;
      facingYaw = 158 * Math.PI / 180;
      playerPalette = {
        skinShadow: "#007985",
        skinMid: "#0adce3",
        skinLight: "#a5fdff",
        heartShadow: "#157fac",
        heartMid: "#55caf0",
        heartLight: "#b8f5ff",
        bellyLight: "#f1f7f8",
        cheekPink: "#ffacc2"
      };
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/model-loader.js
  function createModelLoader() {
    return new THREE.GLTFLoader();
  }
  var init_model_loader = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/model-loader.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/food-asset-library.js
  var food_asset_library_exports = {};
  __export(food_asset_library_exports, {
    instantiateFoodAsset: () => instantiateFoodAsset,
    loadFoodAsset: () => loadFoodAsset,
    releaseFoodAsset: () => releaseFoodAsset
  });
  function canonicalUrl(modelUrl2) {
    return host.resource(modelUrl2);
  }
  function disposeTemplate(template) {
    const geometries = /* @__PURE__ */ new Set(), materials = /* @__PURE__ */ new Set(), textures = /* @__PURE__ */ new Set();
    template?.traverse((node) => {
      if (!node.isMesh) return;
      geometries.add(node.geometry);
      for (const material of [].concat(node.material || [])) {
        materials.add(material);
        for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
      }
    });
    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    for (const texture of textures) texture.dispose();
  }
  async function loadFoodAsset(modelUrl2) {
    const url = canonicalUrl(modelUrl2);
    let entry = assets.get(url);
    if (!entry) {
      entry = { refs: 0, promise: null, template: null };
      entry.promise = createModelLoader().loadAsync(url).then((gltf) => {
        entry.template = gltf.scene;
        return entry.template;
      }).catch((error) => {
        if (assets.get(url) === entry) assets.delete(url);
        throw error;
      });
      assets.set(url, entry);
    }
    entry.refs++;
    return entry.promise;
  }
  function vector3(value, fallback = [0, 0, 0]) {
    if (value?.isVector3) return value.clone();
    return new THREE.Vector3(...Array.isArray(value) ? value : fallback);
  }
  function applyPartTransforms(asset, parts = {}) {
    const found = [];
    for (const [name, transform] of Object.entries(parts || {})) {
      const node = asset.getObjectByName(name);
      if (!node) continue;
      if (transform.position) node.position.copy(vector3(transform.position));
      if (transform.rotation) {
        const rotation = vector3(transform.rotation);
        node.rotation.set(rotation.x, rotation.y, rotation.z);
      }
      if (transform.scale) {
        if (typeof transform.scale === "number") node.scale.setScalar(transform.scale);
        else node.scale.copy(vector3(transform.scale, [1, 1, 1]));
      }
      found.push(name);
    }
    return found;
  }
  function instantiateFoodAsset(template, config = {}) {
    if (!template) throw new TypeError("A loaded food asset template is required.");
    const root = new THREE.Group(), asset = template.clone(true);
    const scale = Number.isFinite(config.visualScale) ? config.visualScale : 1;
    if (scale <= 0) throw new RangeError("visualScale must be greater than zero.");
    const basePosition = vector3(config.position), visualOffset = vector3(config.visualOffset);
    const rotation = vector3(config.rotation);
    asset.scale.multiplyScalar(scale);
    const transformedParts = applyPartTransforms(asset, config.parts);
    asset.traverse((node) => {
      if (!node.isMesh) return;
      node.castShadow = config.castShadow !== false;
      node.receiveShadow = config.receiveShadow !== false;
    });
    root.add(asset);
    root.rotation.set(rotation.x, rotation.y, rotation.z);
    root.position.copy(basePosition);
    root.updateMatrixWorld(true);
    const sourceBounds = new THREE.Box3().setFromObject(root);
    const center = sourceBounds.getCenter(new THREE.Vector3());
    let anchorY = center.y;
    if (config.pivot === "floor") anchorY = sourceBounds.min.y;
    else if (config.pivot === "top") anchorY = sourceBounds.max.y;
    root.position.x += basePosition.x - center.x;
    root.position.y += basePosition.y - anchorY;
    root.position.z += basePosition.z - center.z;
    root.position.add(visualOffset);
    root.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(root);
    root.name = config.name || "food-asset-instance";
    root.userData = {
      visualOnly: true,
      assetScale: scale,
      pivot: config.pivot || "center",
      sourceBounds: { min: sourceBounds.min.toArray(), max: sourceBounds.max.toArray() },
      bounds: { min: bounds.min.toArray(), max: bounds.max.toArray() },
      parts: transformedParts
    };
    return root;
  }
  async function releaseFoodAsset(modelUrl2) {
    const url = canonicalUrl(modelUrl2), entry = assets.get(url);
    if (!entry) return;
    entry.refs = Math.max(0, entry.refs - 1);
    if (entry.refs !== 0) return;
    try {
      const template = await entry.promise;
      if (assets.get(url) === entry && entry.refs === 0) {
        assets.delete(url);
        disposeTemplate(template);
      }
    } catch {
      if (assets.get(url) === entry) assets.delete(url);
    }
  }
  var assets;
  var init_food_asset_library = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/food-asset-library.js"() {
      init_model_loader();
      assets = /* @__PURE__ */ new Map();
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/lab-floor.js
  function createLabFloor(THREE2, scene) {
    const geometry = new THREE2.PlaneGeometry(24e3, 24e3);
    const material = new THREE2.MeshStandardMaterial({ color: "#606567", roughness: 0.72, metalness: 0.24 });
    const floor = new THREE2.Mesh(geometry, material);
    floor.name = "Laboratory expansion-jointed floor";
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -150;
    floor.receiveShadow = true;
    floor.visible = false;
    scene.add(floor);
    let pending2, disposed = false;
    const maps = [];
    function prepare() {
      if (disposed || pending2) return pending2;
      const loader = new THREE2.TextureLoader();
      const load = async (name) => {
        const map = await loader.loadAsync(host.resource("materials/laboratory/floor-" + name + ".webp"));
        if (disposed) {
          map.dispose();
          return null;
        }
        map.colorSpace = name === "color" ? THREE2.SRGBColorSpace : THREE2.NoColorSpace;
        map.wrapS = map.wrapT = THREE2.RepeatWrapping;
        map.repeat.set(36, 36);
        map.anisotropy = 4;
        maps.push(map);
        return map;
      };
      pending2 = Promise.allSettled(["color", "normal", "orm"].map(load)).then((results) => {
        if (disposed) return;
        const failed = results.find((result) => result.status === "rejected");
        if (failed) {
          maps.splice(0).forEach((t) => t.dispose());
          throw failed.reason;
        }
        const [map, normalMap, orm] = results.map((result) => result.value);
        Object.assign(material, { map, normalMap, roughnessMap: orm, metalnessMap: orm, aoMap: orm, roughness: 1, metalness: 1, aoMapIntensity: 0.64 });
        material.color.set("#4a5763");
        material.normalScale.set(0.65, 0.65);
        material.needsUpdate = true;
      }).catch((error) => {
        pending2 = void 0;
        throw error;
      });
      return pending2;
    }
    function dispose() {
      disposed = true;
      floor.removeFromParent();
      geometry.dispose();
      material.dispose();
      maps.splice(0).forEach((t) => t.dispose());
    }
    return { floor, prepare, dispose };
  }
  var init_lab_floor = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/lab-floor.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/lab-exhaust.js
  function createLabExhaust(THREE2, scene, nozzle, direction) {
    const wisps = 12;
    const plane = new THREE2.PlaneGeometry(1, 1);
    const geometry = new THREE2.InstancedBufferGeometry();
    geometry.copy(plane);
    plane.dispose();
    let capacity = 0;
    function reserve(pads) {
      if (pads <= capacity) return;
      if (capacity) geometry.dispose();
      capacity = Math.max(8, pads * 2);
      const starts = new THREE2.InstancedBufferAttribute(new Float32Array(capacity * wisps * 4), 4);
      const phases = new THREE2.InstancedBufferAttribute(new Float32Array(capacity * wisps), 1);
      geometry.setAttribute("start", starts.setUsage(THREE2.DynamicDrawUsage));
      geometry.setAttribute("phase", phases.setUsage(THREE2.DynamicDrawUsage));
    }
    reserve(4);
    geometry.instanceCount = 0;
    const material = new THREE2.ShaderMaterial({
      uniforms: { clock: { value: 0 }, direction: { value: new THREE2.Vector3(direction.x, direction.y, direction.z) } },
      transparent: true,
      depthWrite: false,
      vertexShader: `
      uniform float clock;
      uniform vec3 direction;
      attribute vec4 start;
      attribute float phase;
      varying vec2 q;
      varying float f;
      varying float seed;
      void main(){
        f = fract(clock * .53 + phase);
        seed = phase * 52.7;
        vec3 drift = direction * (128.0*f);
        drift.x -= 15.0*f*f;
        drift.x += 3.4*f*sin(seed + 5.0*f);
        drift.y += 2.3*f*cos(seed + 6.0*f);
        vec4 mv = modelViewMatrix * vec4(start.xyz + drift * start.w, 1.0);
        mv.xy += position.xy * (8.0 + 54.0*f) * start.w;
        q = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * mv;
      }`,
      fragmentShader: `
      varying vec2 q;
      varying float f;
      varying float seed;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){
        vec2 a=floor(p),u=fract(p); u=u*u*(3.0-2.0*u);
        return mix(mix(hash(a),hash(a+vec2(1,0)),u.x),mix(hash(a+vec2(0,1)),hash(a+1.0),u.x),u.y);
      }
      void main(){
        vec2 p=q*1.6+vec2(seed,f*2.0);
        float detail=.65*noise(p)+.35*noise(p*2.6+5.0);
        float edge=length(q)+.38*(.5-detail);
        float mist=(1.0-smoothstep(.20,.97,edge))*smoothstep(0.0,.08,f)*(1.0-smoothstep(.52,1.0,f));
        gl_FragColor=vec4(vec3(.77,.81,.81),mist*(.28+.26*detail));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    });
    const plumes = new THREE2.Mesh(geometry, material);
    plumes.name = "Test drum pneumatic exhaust";
    plumes.frustumCulled = false;
    plumes.visible = false;
    scene.add(plumes);
    function update(time, enabled, platforms, getVisual) {
      plumes.visible = enabled && platforms?.length > 0 && !!getVisual;
      if (!plumes.visible) return;
      reserve(platforms.length);
      const starts = geometry.attributes.start, phases = geometry.attributes.phase;
      let count = 0;
      for (const p of platforms) {
        if (p.id !== 0 && p.shape !== "circle") continue;
        const root = getVisual(p.id);
        if (!root?.visible) continue;
        const s = root.scale.x, origin = root.position;
        for (let j = 0; j < wisps; j++) {
          starts.setXYZW(count, origin.x + nozzle.x * s, origin.y + nozzle.y * s, origin.z + nozzle.z * s, s);
          phases.setX(count++, j / wisps + p.id * 0.61803 % 1);
        }
      }
      starts.needsUpdate = phases.needsUpdate = true;
      geometry.instanceCount = count;
      material.uniforms.clock.value = time;
      plumes.visible = count > 0;
    }
    function dispose() {
      plumes.removeFromParent();
      geometry.dispose();
      material.dispose();
    }
    return { update, dispose };
  }
  var init_lab_exhaust = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/lab-exhaust.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/lab-feedback.js
  function feedbackColor(feedback) {
    return FEEDBACK_COLORS[feedback] || FEEDBACK_COLORS.center;
  }
  function nextLensStep(lit, manualCenters) {
    const count = Math.max(0, Math.min(4, Number.isFinite(manualCenters) ? manualCenters : 0));
    return { count, changed: lit !== count };
  }
  function ringState(touch, now) {
    if (!touch || !Number.isFinite(touch.time)) return { visible: false, age: Infinity };
    const age = now - touch.time;
    return { visible: age >= 0 && age < 1.45, age };
  }
  function rotorRamp(launchedAt, now) {
    if (launchedAt === null || !Number.isFinite(launchedAt)) return 0;
    const t = Math.min(1, Math.max(0, (now - launchedAt) / 0.6));
    return t * t * (3 - 2 * t);
  }
  function preheatRatio(chargeRatio) {
    if (!Number.isFinite(chargeRatio)) return 0;
    return Math.min(1, Math.max(0, chargeRatio));
  }
  function benchPose(feedback) {
    switch (feedback) {
      case "short":
        return { tilt: 0.32, swing: 0 };
      case "long":
        return { tilt: -0.32, swing: 0 };
      case "moved":
        return { tilt: 0, swing: 0.42 };
      default:
        return { tilt: 0, swing: 0 };
    }
  }
  function successPose(feedback) {
    if (feedback === "center") return { nod: 0.16, latch: 1 };
    return { nod: 0, latch: 0 };
  }
  function benchReturn(age) {
    if (!Number.isFinite(age) || age < 0) return 0;
    return Math.max(0, Math.min(1, 1 - age / 1.45));
  }
  var FEEDBACK_COLORS;
  var init_lab_feedback = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/lab-feedback.js"() {
      FEEDBACK_COLORS = Object.freeze({
        center: "#55f6dc",
        short: "#f2b454",
        long: "#f2b454",
        moved: "#f28b38"
      });
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/lab-calibration.js
  function createLabCalibration(THREE2, scene, { G, M, workDrone }) {
    const root = new THREE2.Group();
    root.name = "Wind tunnel instruments";
    root.visible = false;
    scene.add(root);
    const fixture = new THREE2.Group();
    root.add(fixture);
    const make = (parent, geometry, material, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
      const node = new THREE2.Mesh(geometry, material);
      node.position.set(x, y, z);
      node.scale.set(sx, sy, sz);
      parent.add(node);
      return node;
    };
    const mast = make(fixture, G.cyl, M.steel);
    mast.scale.set(1.1, 21, 1.1);
    mast.position.y = 10.5;
    const ribbonSegments = 8;
    const positions = new Float32Array((ribbonSegments + 1) * 6);
    const ribbonGeometry = new THREE2.BufferGeometry();
    ribbonGeometry.setAttribute("position", new THREE2.BufferAttribute(positions, 3).setUsage(THREE2.DynamicDrawUsage));
    const indices = [];
    for (let i = 0; i < ribbonSegments; i++) {
      const v = 2 * i;
      indices.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
    }
    ribbonGeometry.setIndex(indices);
    const colors = [];
    const amber = new THREE2.Color("#ff952f"), ivory = new THREE2.Color("#fff7d5");
    for (let i = 0; i <= ribbonSegments; i++) {
      const band = i === 4 || i === 5 ? ivory : amber;
      colors.push(band.r, band.g, band.b, band.r, band.g, band.b);
    }
    ribbonGeometry.setAttribute("color", new THREE2.Float32BufferAttribute(colors, 3));
    const stripe = new THREE2.MeshBasicMaterial({ vertexColors: true, side: THREE2.DoubleSide, toneMapped: false });
    const ribbon = make(fixture, ribbonGeometry, stripe);
    ribbon.name = "Calibrated wind streamer";
    ribbon.frustumCulled = false;
    ribbon.position.y = 20;
    const gauge = new THREE2.Group();
    gauge.rotation.y = Math.PI / 4;
    fixture.add(gauge);
    const housing = make(gauge, G.box, M.core);
    housing.scale.set(36, 7, 6);
    housing.position.y = 2;
    const lenses = new THREE2.InstancedMesh(G.box, new THREE2.MeshBasicMaterial(), 4);
    const matrix = new THREE2.Matrix4().makeScale(6.1, 3.4, 4.6);
    for (let i = 0; i < lenses.count; i++) {
      matrix.setPosition(i * 8 - 12, 5.1, -2.1);
      lenses.setMatrixAt(i, matrix);
    }
    lenses.name = "Four flight equipment indicators";
    gauge.add(lenses);
    const on = new THREE2.Color("#6affea"), off = new THREE2.Color("#526165");
    let lit = -1, lastTouchTime = null;
    const preheatMat = new THREE2.MeshStandardMaterial({ color: "#2a3a3d", emissive: "#46b7be", emissiveIntensity: 0.2, roughness: 0.4 });
    const preheatPivot = new THREE2.Group();
    preheatPivot.position.y = 18;
    fixture.add(preheatPivot);
    make(preheatPivot, G.box, preheatMat, 0, 0, 0, 8, 1, 2);
    const benchPivot = new THREE2.Group();
    benchPivot.position.set(0, 5.1, -2.1);
    gauge.add(benchPivot);
    make(benchPivot, G.box, M.steel, 0, 0, 0, 6, 1.6, 1.6);
    const latch = make(benchPivot, G.box, M.core, 2.4, 0, 1.2, 1.2, 1.2, 1.2);
    latch.name = "Bench success latch";
    const aimMaterial = new THREE2.MeshBasicMaterial({ color: "#fff4c5", transparent: true, depthWrite: false });
    const actualMaterial = new THREE2.MeshBasicMaterial({ color: "#55f6dc", transparent: true, depthWrite: false });
    const ringGeometry = new THREE2.RingGeometry(8.8, 12, 28);
    const spotGeometry = new THREE2.ShapeGeometry((() => {
      const ticks = [];
      for (let i = 0; i < 4; i++) {
        const angle = Math.PI * i / 2, shape = new THREE2.Shape();
        shape.absarc(0, 0, 19, angle - 0.2, angle + 0.2, false);
        shape.absarc(0, 0, 16.3, angle + 0.2, angle - 0.2, true);
        shape.closePath();
        ticks.push(shape);
      }
      const dot = new THREE2.Shape();
      dot.absarc(0, 0, 4.3, 0, Math.PI * 2, false);
      ticks.push(dot);
      return ticks;
    })());
    const aim = make(root, ringGeometry, aimMaterial), actual = make(root, spotGeometry, actualMaterial);
    aim.name = "Release aim without wind";
    actual.name = "Measured touchdown";
    aim.rotation.x = actual.rotation.x = -Math.PI / 2;
    let aircraft, blades, bladeParts, aircraftBatches = [], lastTime = -1, launchTime = null;
    const berth = new THREE2.Vector3();
    function prepareAircraft() {
      aircraft = workDrone(root);
      aircraft.name = "Flight test prototype";
      aircraft.visible = false;
      const batches = /* @__PURE__ */ new Map();
      const parts = aircraft.children.slice();
      for (const part of parts) {
        const key = part.geometry.uuid + part.material.uuid;
        if (!batches.has(key)) batches.set(key, []);
        batches.get(key).push(part);
      }
      for (const group of batches.values()) {
        const first = group[0];
        if (group.length === 1) continue;
        const batch = new THREE2.InstancedMesh(first.geometry, first.material, group.length);
        group.forEach((part, i) => {
          part.updateMatrix();
          batch.setMatrixAt(i, part.matrix);
          part.removeFromParent();
        });
        if (first.userData.rotorBlade) {
          blades = batch;
          bladeParts = group;
        }
        batch.castShadow = true;
        batch.receiveShadow = true;
        aircraft.add(batch);
        aircraftBatches.push(batch);
      }
      aircraft.scale.setScalar(0.63);
    }
    function update(time, enabled, platforms, getVisual, lab) {
      root.visible = Boolean(enabled && lab && getVisual);
      if (!root.visible) {
        lastTime = -1;
        return;
      }
      const finishing = lab.currentId >= lab.goalHops && lab.manualCenters === lenses.count;
      const fixtureId = finishing ? lab.currentId : lab.targetId;
      const target = platforms.find((p) => p.id === fixtureId);
      const visual = getVisual(fixtureId);
      fixture.visible = !!visual && !!target;
      ribbon.visible = !finishing;
      if (fixture.visible) {
        const edge = target.r * 0.61;
        fixture.position.set(visual.position.x + edge, visual.position.y + 0.8, visual.position.z - edge);
        const strength = Math.min(1, Math.abs(lab.drift) / 24), sign = Math.sign(lab.drift) || 1;
        ribbon.rotation.y = Math.atan2(-lab.headingX * sign, lab.headingZ * sign);
        for (let i = 0; i <= ribbonSegments; i++) {
          const t = i / ribbonSegments;
          const length = t * (2 + strength * 33);
          const droop = -t * t * (14 - strength * 12);
          const flutter = Math.sin(9 * t - time * (5 + strength * 5)) * 2.8 * strength * t;
          const halfWidth = (1 - 0.72 * t) * 5.3;
          const pos = ribbonGeometry.attributes.position;
          pos.setXYZ(i * 2, length - halfWidth * (1 - strength), droop + halfWidth * strength, flutter);
          pos.setXYZ(i * 2 + 1, length + halfWidth * (1 - strength), droop - halfWidth * strength, flutter);
        }
        ribbonGeometry.attributes.position.needsUpdate = true;
      }
      const lens = nextLensStep(lit, lab.manualCenters);
      if (lens.changed) {
        lit = lens.count;
        for (let i = 0; i < lenses.count; i++) lenses.setColorAt(i, i < lit ? on : off);
        lenses.instanceColor.needsUpdate = true;
      }
      const ratio = preheatRatio(lab.chargeRatio);
      preheatPivot.rotation.z = -0.6 * ratio;
      preheatMat.emissiveIntensity = 0.2 + 0.8 * ratio;
      const touch = lab.lastTouchdown;
      const ring = ringState(touch, lab.time);
      const pad = ring.visible && touch && getVisual(touch.platformId);
      aim.visible = actual.visible = !!pad;
      if (pad) {
        aim.position.set(pad.position.x + touch.aimZ - touch.targetZ, pad.position.y + 2.1, pad.position.z + touch.aimX - touch.targetX);
        actual.position.set(pad.position.x + touch.actualZ - touch.targetZ, pad.position.y + 2.2, pad.position.z + touch.actualX - touch.targetX);
        aimMaterial.opacity = actualMaterial.opacity = Math.min(1, (1.45 - ring.age) / 0.43);
        if (touch.time !== lastTouchTime) {
          lastTouchTime = touch.time;
          actualMaterial.color.set(feedbackColor(touch.feedback));
        }
      } else {
        lastTouchTime = null;
      }
      const pose = benchPose(touch?.feedback);
      const success = successPose(touch?.feedback);
      const benchK = ring.visible ? benchReturn(ring.age) : 0;
      benchPivot.rotation.z = pose.tilt * benchK + success.nod * benchK;
      benchPivot.rotation.y = pose.swing * benchK;
      latch.scale.set(1.2, 1.2, 1.2 - 0.85 * success.latch * benchK);
      if (lastTime < 0 || lab.time < lastTime) launchTime = null;
      const dt = Math.max(0, Math.min(0.12, lab.time - lastTime));
      lastTime = lab.time;
      const inTerminal = lab.currentId >= lab.goalHops - 2;
      if (!inTerminal) {
        if (aircraft) aircraft.visible = false;
        return;
      }
      if (!aircraft) prepareAircraft();
      const padId = Math.max(lab.currentId, lab.goalHops);
      const anchor = getVisual(padId);
      if (!anchor) {
        aircraft.visible = false;
        return;
      }
      const alreadyParked = aircraft.visible && launchTime === null;
      aircraft.visible = true;
      if (launchTime === null) {
        berth.set(anchor.position.x + 79, anchor.position.y - 42, anchor.position.z - 75);
        if (!alreadyParked || lab.currentId === lab.goalHops - 2) aircraft.position.copy(berth);
        else aircraft.position.lerp(berth, 1 - Math.exp(-dt * 5));
        if (lab.complete) {
          launchTime = lab.time;
          berth.copy(aircraft.position);
        }
      }
      if (launchTime !== null) {
        const t = time === 0 ? 1 : Math.min(1, (lab.time - launchTime) / 1.24);
        aircraft.position.copy(berth);
        aircraft.position.y += 95 * t * t * (3 - 2 * t);
        aircraft.position.z -= 50 * t * t;
        aircraft.rotation.z = Math.sin(t * Math.PI) * 0.1;
        if (blades) {
          const speed = 32 * rotorRamp(launchTime, lab.time);
          bladeParts.forEach((part, i) => {
            part.rotation.y = part.userData.restAngle + lab.time * speed * part.userData.rotorBlade;
            part.updateMatrix();
            blades.setMatrixAt(i, part.matrix);
          });
          blades.instanceMatrix.needsUpdate = true;
        }
      } else {
        aircraft.rotation.z = 0;
      }
    }
    function dispose() {
      root.removeFromParent();
      lenses.dispose();
      lenses.material.dispose();
      aircraftBatches.forEach((batch) => batch.dispose());
      stripe.dispose();
      ribbonGeometry.dispose();
      ringGeometry.dispose();
      spotGeometry.dispose();
      aimMaterial.dispose();
      actualMaterial.dispose();
      preheatMat.dispose();
    }
    return { update, dispose };
  }
  var init_lab_calibration = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/lab-calibration.js"() {
      init_lab_feedback();
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/lab-test-pads.js
  function createLabTestPads(THREE2, { geo, mat, mesh, box, beam, roundedPad, G, M, screenMaterials }) {
    const brightMetal = mat({ color: "#aeb5b6", map: M.silver.map, roughness: 0.48, roughnessMap: M.silver.roughnessMap, metalness: 0.64 });
    const machinedSteel = mat({ color: "#9aa2a4", map: M.silver.map, roughness: 0.53, roughnessMap: M.silver.roughnessMap, metalness: 0.6 });
    const ring = (key, radius, tube, segments = 48) => geo(`lab-test-ring:${key}`, () => new THREE2.TorusGeometry(radius, tube, 6, segments));
    const setName = (object, name) => {
      object.name = name;
      object.userData.labTestPadPart = name;
      return object;
    };
    const disk = (root, key, size, height, radius, material, y, circle) => setName(
      mesh(root, roundedPad(size, size, height, radius, circle), material, 0, y, 0),
      key
    );
    const horizontalRing = (root, key, radius, tube, material, y) => {
      const object = mesh(root, ring(key, radius, tube), material, 0, y, 0);
      object.rotation.x = Math.PI / 2;
      return setName(object, key);
    };
    function createFan(variant) {
      const root = new THREE2.Group();
      root.userData.labTestPadShape = "circle";
      root.userData.labTestPadKind = "fan";
      root.userData.labTestPadVariant = variant;
      disk(root, "fan-brushed-lid", 104, 3.5, 5, brightMetal, 0, true);
      horizontalRing(root, "fan-lid-rim", 46, 1.7, M.steel, -1.7);
      horizontalRing(root, "fan-lid-inner-ring", 34, 0.9, machinedSteel, -0.35);
      horizontalRing(root, "fan-lid-screw-track", 44, 0.55, M.darkSteel, -0.25);
      for (let i = -1; i <= 1; i++) {
        const slot = box(root, M.core, 0, 0.18, i * 10, 36, 0.5, 6.2);
        setName(slot, `fan-top-grille-${i + 2}`);
        const lip = box(root, machinedSteel, 0, 0.43, i * 10, 38, 0.32, 0.7);
        setName(lip, `fan-grille-lip-${i + 2}`);
      }
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6, x = Math.cos(a) * 44, z = Math.sin(a) * 44;
        setName(mesh(root, G.cyl, i % 3 === 0 ? M.amber : M.darkSteel, x, 0.12, z, 1.05, 0.42, 1.05), `fan-lid-fastener-${i}`);
      }
      disk(root, "fan-upper-collar", 94, 12, 3, brightMetal, -3.5, true);
      horizontalRing(root, "fan-upper-alloy-band", 48, 1.4, brightMetal, -6.2);
      horizontalRing(root, "fan-upper-cyan-light", 45.4, 1.05, M.cyan, -15.3);
      disk(root, "fan-inner-hub", 69, 48, 4, machinedSteel, -35, true);
      const accessDoor = geo("fan-curved-door", () => new THREE2.CylinderGeometry(38.5, 39.2, 26, 8, 1, true, 0.06, 0.82));
      const lowerDoor = geo("fan-lower-fairing", () => new THREE2.CylinderGeometry(39.4, 34.5, 12, 8, 1, true, 0.06, 0.91));
      for (let i = 0; i < 6; i++) {
        mesh(root, accessDoor, machinedSteel, 0, -38, 0).rotation.y = i * Math.PI / 3;
        mesh(root, lowerDoor, brightMetal, 0, -69, 0).rotation.y = i * Math.PI / 3;
        const a = i * Math.PI / 3, ca = Math.cos(a), sa = Math.sin(a), x = ca * 43, z = sa * 43, rot = Math.PI / 2 - a;
        const claw = box(root, M.darkSteel, x, -36, z, 8, 44, 5.2);
        claw.rotation.y = rot;
        setName(claw, `fan-claw-${i}`);
        const shoe = box(root, machinedSteel, x, -57, z, 10, 5, 6.2);
        shoe.rotation.y = rot;
        setName(shoe, `fan-claw-foot-${i}`);
        const rod = mesh(root, G.cyl, brightMetal, ca * 36, -35, sa * 36, 2.05, 40, 2.05);
        setName(rod, `fan-compression-piston-${i}`);
        const rodTop = mesh(root, G.cyl, M.steel, ca * 36, -13, sa * 36, 4.1, 4.4, 4.1);
        setName(rodTop, `fan-piston-head-${i}`);
        const latch = box(root, M.steel, x, -17, z, 8.8, 4, 6);
        latch.rotation.y = rot;
        setName(latch, `fan-clamp-cap-${i}`);
      }
      horizontalRing(root, "fan-middle-lock-hoop", 49, 1.25, M.steel, -27);
      horizontalRing(root, "fan-lower-cyan-band", 43, 1.02, M.cyan, -59);
      horizontalRing(root, "fan-lower-machined-hoop", 46, 1.1, machinedSteel, -64);
      disk(root, "fan-lower-plenum", 78, 16, 4, M.darkSteel, -73, true);
      disk(root, "fan-bottom-hub", 66, 8, 4, M.core, -85, true);
      horizontalRing(root, "fan-bottom-alloy-lip", 38, 1, M.steel, -81);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        if (i === 6) continue;
        const x = Math.cos(a) * 39, z = Math.sin(a) * 39, rot = Math.PI / 2 - a;
        const vent = box(root, M.core, x, -75, z, 9, 7, 2.5);
        vent.rotation.y = rot;
        setName(vent, `fan-air-port-${i}`);
        for (let j = -1; j <= 1; j++) {
          const slat = box(root, machinedSteel, x, -75 + j * 1.8, z + Math.sin(a) * 0.9, 6.2, 0.75, 0.9);
          slat.rotation.y = rot;
          setName(slat, `fan-air-slat-${i}-${j + 1}`);
        }
      }
      const nozzleTube = beam(root, [0, -83, -34], [0, -83, -45.8], 3.5, M.darkSteel);
      setName(nozzleTube, "fan-exhaust-tube");
      const collar = beam(root, [0, -83, -44.3], [0, -83, -48], 4.8, M.steel);
      setName(collar, "fan-exhaust-collar");
      const mouthRing = mesh(root, ring("fan-exhaust-mouth", 4.5, 0.7, 32), M.steel, LAB_EXHAUST.x, LAB_EXHAUST.y, LAB_EXHAUST.z + 0.7);
      setName(mouthRing, "fan-exhaust-mouth-ring");
      const mouth = beam(root, [0, -83, -48.1], [LAB_EXHAUST.x, LAB_EXHAUST.y, LAB_EXHAUST.z], 3.2, M.core);
      setName(mouth, "fan-exhaust-mouth-dark");
      return root;
    }
    function createCabinet(variant) {
      const root = new THREE2.Group();
      root.userData.labTestPadShape = "square";
      root.userData.labTestPadKind = "cabinet";
      root.userData.labTestPadVariant = variant;
      disk(root, "cabinet-brushed-top", 97, 6, 9, brightMetal, 0, false);
      disk(root, "cabinet-top-underframe", 84, 5, 8, M.darkSteel, -6.5, false);
      disk(root, "cabinet-main-core", 78, 49, 8, M.core, -12, false);
      disk(root, "cabinet-bottom-skid", 74, 12, 8, machinedSteel, -61, false);
      disk(root, "cabinet-foot-rim", 72, 4, 8, M.darkSteel, -73, false);
      if (variant % 2 === 0) {
        for (let i = -1; i <= 1; i++) {
          const slot = box(root, M.darkSteel, i * 14, 0.22, 0, 6.5, 0.4, 36);
          setName(slot, `cabinet-top-inset-${i + 1}`);
        }
      } else horizontalRing(root, "cabinet-top-guide", 25, 0.8, M.steel, 0.15);
      for (const x of [-39, 39]) for (const z of [-39, 39]) {
        setName(mesh(root, G.cyl, M.darkSteel, x, 0.16, z, 1.2, 0.38, 1.2), `cabinet-top-fastener-${x}-${z}`);
      }
      const serviceBay = (face, side) => {
        const frontZ = face === "z", edge = side * 39.5;
        const place = (name, material, u, y, w, h, d, offset = 0) => {
          const x = frontZ ? u : edge + side * offset, z = frontZ ? edge + side * offset : u;
          const object = box(root, material, x, y, z, frontZ ? w : d, h, frontZ ? d : w);
          return setName(object, name);
        };
        const prefix = `cabinet-bay-${face}-${side}`;
        place(`${prefix}-skid-indicator`, M.cyan, 0, -10, 56, 1.8, 1.5, 0.8);
        place(`${prefix}-lower-amber`, M.amber, -22, -62, 14, 1.6, 1.3, 0.4);
        place(`${prefix}-dark-recess`, M.darkSteel, 0, -34, 52, 35, 1.4, 0.7);
        for (const u of [-28, 28]) place(`${prefix}-silver-rail-${u}`, machinedSteel, u, -34, 2.4, 37, 3.2, 1.9);
        for (const y of [-16, -52]) place(`${prefix}-silver-crossbar-${y}`, M.steel, 0, y, 58, 2.2, 3.2, 1.9);
        for (let i = -2; i <= 3; i++) place(`${prefix}-heatsink-fin-${i}`, M.steel, -12 + i * 4.2, -33, 1.35, 23, 1, 1.65);
        place(`${prefix}-drawer-face`, M.panel, 12, -35, 22, 23, 1.2, 1.75);
        place(`${prefix}-drawer-handle`, M.darkSteel, 12, -35, 10, 2.2, 1, 2.5);
        place(`${prefix}-connector-well`, M.core, 20, -45, 14, 13, 1.1, 1.8);
        place(`${prefix}-cyan-slit-accent`, M.cyan, 20, -45, 10, 1.6, 0.8, 2.55);
        place(`${prefix}-cyan-status`, M.cyan, -20, -17, 15, 1.3, 1, 2.45);
        place(`${prefix}-lower-service-slot`, M.core, 0, -58, 30, 4, 1.2, 1.8);
      };
      serviceBay("z", -1);
      serviceBay("x", -1);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const x = sx * 38.8, z = sz * 38.8;
        const rail = box(root, machinedSteel, x, -37, z, 3, 53, 3);
        rail.rotation.y = Math.PI / 4;
        setName(rail, `cabinet-corner-strap-${sx}-${sz}`);
        const catchPlate = box(root, M.steel, x, -10, z, 6, 3.4, 3.6);
        catchPlate.rotation.y = Math.PI / 4;
        setName(catchPlate, `cabinet-top-catch-${sx}-${sz}`);
      }
      if (screenMaterials?.length) {
        const idPanel = box(root, M.darkSteel, -28, -63, -37.4, 12, 8, 1.8);
        setName(idPanel, "cabinet-id-panel");
        const screen = mesh(root, geo("lab-test-cabinet-screen", () => new THREE2.PlaneGeometry(1, 1)), screenMaterials[variant % screenMaterials.length], -28, -63, -38.45, 8.4, 5.2, 1);
        screen.rotation.y = Math.PI;
        screen.castShadow = false;
        setName(screen, "cabinet-id-screen");
      }
      return root;
    }
    return function createLanding(shape, variant = 0) {
      const index = Number.isFinite(variant) ? Math.abs(Math.trunc(variant)) : 0;
      return shape === "circle" ? createFan(index) : createCabinet(index);
    };
  }
  var LAB_EXHAUST, LAB_EXHAUST_DIRECTION;
  var init_lab_test_pads = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/lab-test-pads.js"() {
      LAB_EXHAUST = Object.freeze({ x: 0, y: -83, z: -48.8 });
      LAB_EXHAUST_DIRECTION = Object.freeze({ x: 0, y: -0.55, z: -0.84 });
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/world-laboratory.js
  var world_laboratory_exports = {};
  __export(world_laboratory_exports, {
    createLaboratoryKit: () => createLaboratoryKit
  });
  function createLaboratoryKit(THREE2, scene) {
    const geometries = /* @__PURE__ */ new Map(), materials = /* @__PURE__ */ new Set(), textures = [];
    const { setRoute: reserveRoute, routeCenter, clearRoute } = createRouteClearance(THREE2, { limit: 23, margin: 66, sightPadding: 70 });
    const { setRoute: reserveWallRoute, clearRoute: clearWallRoute } = createRouteClearance(THREE2, { limit: 23, margin: 12, sightPadding: 24 });
    let route = [], outerLeft = 650, outerRight = -650;
    function setRoute(platforms) {
      reserveRoute(platforms);
      reserveWallRoute(platforms);
      route = platforms.map((p) => ({ x: p.baseZ ?? p.z, z: p.baseX ?? p.x }));
      const spread = route.slice(0, 24).map((p) => (p.x - p.z) / 2);
      outerLeft = Math.max(0, ...spread) + 410;
      outerRight = Math.min(0, ...spread) - 410;
    }
    const rand = (a, b = 0) => {
      const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };
    const geo = (key, fn) => {
      if (!geometries.has(key)) geometries.set(key, fn());
      return geometries.get(key);
    };
    const mat = (options) => {
      const m = new THREE2.MeshPhysicalMaterial(options);
      materials.add(m);
      return m;
    };
    const brushedSilver = (() => {
      const t = host.bakedTexture(THREE2, "laboratory-0.png");
      t.colorSpace = THREE2.SRGBColorSpace;
      const bump = host.bakedTexture(THREE2, "laboratory-0.png");
      bump.colorSpace = THREE2.NoColorSpace;
      const roughness = host.bakedTexture(THREE2, "laboratory-1.png");
      for (const map of [t, bump, roughness]) {
        map.wrapS = map.wrapT = THREE2.RepeatWrapping;
        map.repeat.set(1.4, 1.4);
        textures.push(map);
      }
      return { map: t, bump, roughness };
    })();
    const G = { box: geo("unit-box", () => new THREE2.BoxGeometry(1, 1, 1)), cyl: geo("unit-cylinder", () => new THREE2.CylinderGeometry(1, 1, 1, 20)), sphere: geo("unit-sphere", () => new THREE2.SphereGeometry(1, 14, 9)), indicator: geo("indicator-lens", () => new THREE2.SphereGeometry(1, 8, 5)), pin: geo("machined-pin", () => new THREE2.CylinderGeometry(1, 1, 1, 8)), torus: geo("unit-torus", () => new THREE2.TorusGeometry(1, 0.13, 8, 32)) };
    const M = {
      concrete: mat({ color: "#6d7982", roughness: 0.78, metalness: 0.14 }),
      steel: mat({ color: "#c2cdd4", roughness: 0.34, metalness: 0.68 }),
      darkSteel: mat({ color: "#4e5d68", roughness: 0.38, metalness: 0.62 }),
      core: mat({ color: "#1c282d", roughness: 0.52, metalness: 0.57 }),
      deck: mat({ color: "#e4eaee", roughness: 0.36, metalness: 0.34 }),
      panel: mat({ color: "#b9c5cd", roughness: 0.46, metalness: 0.42 }),
      silver: mat({ map: brushedSilver.map, bumpMap: brushedSilver.bump, bumpScale: 0.13, color: "#dde5eb", roughnessMap: brushedSilver.roughness, roughness: 0.34, metalness: 0.62 }),
      rubber: mat({ color: "#20292d", roughness: 0.82 }),
      glass: mat({ color: "#91a09c", roughness: 0.34, metalness: 0.12, emissive: "#263331", emissiveIntensity: 0.16 }),
      screen: mat({ color: "#133746", emissive: "#1f91a3", emissiveIntensity: 0.72, roughness: 0.3 }),
      cyan: mat({ color: "#72f4ff", emissive: "#48d8f0", emissiveIntensity: 1.5, roughness: 0.25 }),
      amber: mat({ color: "#e3a34c", emissive: "#aa5817", emissiveIntensity: 0.48, roughness: 0.38 }),
      orange: mat({ color: "#f28b38", emissive: "#a44614", emissiveIntensity: 0.32, roughness: 0.4 }),
      white: mat({ color: "#e6ece9", roughness: 0.34, metalness: 0.24 }),
      prop: mat({ color: "#637177", roughness: 0.6, metalness: 0.42 })
    };
    const hangarWallTex = host.bakedTexture(THREE2, "tex-lab-wall.webp");
    hangarWallTex.colorSpace = THREE2.SRGBColorSpace;
    textures.push(hangarWallTex);
    const hangarWallMat = mat({ map: hangarWallTex, emissive: "#a4cde0", emissiveMap: hangarWallTex, emissiveIntensity: 0.28, roughness: 0.44, metalness: 0.38 });
    const shaftMat = new THREE2.MeshBasicMaterial({ color: "#dff6ff", transparent: true, opacity: 0.085, depthWrite: false, side: THREE2.DoubleSide, blending: THREE2.AdditiveBlending });
    const pitMistMat = new THREE2.MeshBasicMaterial({ color: "#9bb8c7", transparent: true, opacity: 0.11, depthWrite: false, side: THREE2.DoubleSide });
    materials.add(shaftMat, pitMistMat);
    for (const material of [M.steel, M.deck, M.panel]) {
      material.map = brushedSilver.map;
      material.roughnessMap = brushedSilver.roughness;
      material.bumpMap = brushedSilver.bump;
      material.bumpScale = 0.055;
    }
    function mesh(parent, g, m, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) {
      const small = g === G.cyl && sx <= 4.2 && sz <= 4.2 ? G.pin : g === G.sphere && Math.max(sx, sy, sz) < 3 ? G.indicator : g;
      const o = new THREE2.Mesh(small, m);
      o.position.set(x, y, z);
      o.scale.set(sx, sy, sz);
      o.castShadow = true;
      o.receiveShadow = true;
      parent.add(o);
      return o;
    }
    function box(parent, m, x, y, z, w, h, d) {
      return mesh(parent, G.box, m, x, y, z, w, h, d);
    }
    function addBoxes(parent, parts) {
      for (const part of parts) box(parent, ...part);
    }
    function group(parent, x = 0, y = 0, z = 0) {
      const g = new THREE2.Group();
      g.position.set(x, y, z);
      parent.add(g);
      return g;
    }
    function beam(parent, a, b, r, m = M.darkSteel) {
      const p = new THREE2.Vector3(...a), q = new THREE2.Vector3(...b), d = q.clone().sub(p), mid = p.add(q).multiplyScalar(0.5);
      const o = mesh(parent, G.cyl, m, mid.x, mid.y, mid.z, r, d.length(), r);
      o.quaternion.setFromUnitVectors(new THREE2.Vector3(0, 1, 0), d.normalize());
      return o;
    }
    function roundedPad(w, d, h, r = 5, circle = false) {
      return geo(`pad:${w}:${d}:${h}:${r}:${circle}`, () => {
        const b = Math.min(1.5, h * 0.2);
        if (circle) {
          const a = w / 2 - r;
          const profile = [
            [0, -h],
            [a - b, -h],
            [a, -h],
            [a + b * 0.72, -h + b * 0.28],
            [a + b, -h + b],
            [a + b, -b],
            [a + b * 0.72, -b * 0.28],
            [a, 0],
            [a - b, 0],
            [0, 0]
          ];
          return new THREE2.LatheGeometry(profile.map(([radius, y]) => new THREE2.Vector2(radius, y)), 48);
        }
        const s = new THREE2.Shape(), x = -w / 2, z = -d / 2;
        s.moveTo(x + r, z);
        s.lineTo(x + w - r, z);
        s.quadraticCurveTo(x + w, z, x + w, z + r);
        s.lineTo(x + w, z + d - r);
        s.quadraticCurveTo(x + w, z + d, x + w - r, z + d);
        s.lineTo(x + r, z + d);
        s.quadraticCurveTo(x, z + d, x, z + d - r);
        s.lineTo(x, z + r);
        s.quadraticCurveTo(x, z, x + r, z);
        const g = new THREE2.ExtrudeGeometry(s, { depth: Math.max(0.1, h - b * 2), bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 8 });
        g.rotateX(-Math.PI / 2);
        g.translate(0, b - h, 0);
        g.computeVertexNormals();
        const uv = g.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 120 + 0.5, uv.getY(i) / 120 + 0.5);
        return g;
      });
    }
    function place(index, advance, side, offset) {
      const axis = index * 405 + advance, center = routeCenter(axis);
      return [axis + center + side * offset, axis - center - side * offset];
    }
    function routeAngle(axis, side = 1) {
      for (let i = 0; i < route.length - 1; i++) {
        const p2 = route[i], q2 = route[i + 1], a = (p2.x + p2.z) / 2, b = (q2.x + q2.z) / 2;
        if (axis <= b) {
          const dx = q2.x - p2.x, dz = q2.z - p2.z, theta = Math.atan2(-dz, dx);
          return theta + (side > 0 ? 0 : Math.PI);
        }
      }
      const p = route[Math.max(0, route.length - 2)] || { x: 0, z: 0 }, q = route[route.length - 1] || { x: 0, z: 1 };
      return Math.atan2(-(q.z - p.z), q.x - p.x) + (side > 0 ? 0 : Math.PI);
    }
    const screenMaterials = [];
    function makeScreenMaterials() {
      for (let i = 0; i < 4; i++) {
        const t = host.bakedTexture(THREE2, "laboratory-" + (i + 2) + ".png");
        t.colorSpace = THREE2.SRGBColorSpace;
        textures.push(t);
        screenMaterials.push(mat({ map: t, emissive: "#16464f", emissiveMap: t, emissiveIntensity: 0.78, roughness: 0.3 }));
      }
    }
    makeScreenMaterials();
    const posterMaterial = (() => {
      const t = host.bakedTexture(THREE2, "laboratory-6.png");
      t.colorSpace = THREE2.SRGBColorSpace;
      textures.push(t);
      return mat({ map: t, roughness: 0.76, metalness: 0.04 });
    })();
    function screen(parent, x, y, z, w, h, seed = 0) {
      const mount = group(parent, x, y, z);
      mount.rotation.y = -Math.PI * 0.75;
      box(mount, M.rubber, 0, 0, 0, w + 6, h + 6, 5);
      box(mount, M.darkSteel, 0, 0, 3, w + 3, h + 3, 3);
      const panel = mesh(mount, geo("screen-plane", () => new THREE2.PlaneGeometry(1, 1)), screenMaterials[Math.abs(seed) % screenMaterials.length], 0, 0, 4.7, w, h);
      panel.castShadow = false;
    }
    function workstation(parent, seed = 0) {
      const g = group(parent);
      g.userData.clearanceUnit = true;
      box(g, M.darkSteel, 0, 24, 0, 94, 5, 52);
      box(g, M.steel, 0, 12, -22, 82, 22, 3);
      box(g, M.steel, 0, 12, 22, 82, 22, 3);
      for (const x of [-41, 41]) box(g, M.darkSteel, x, 13, 0, 4, 26, 48);
      box(g, M.deck, 0, 39, 0, 100, 6, 60);
      screen(g, -21, 65, -22, 40, 25, seed);
      screen(g, 23, 65, -22, 40, 25, seed + 1);
      const details = [[M.rubber, 0, 44, 19, 42, 2, 18]];
      for (let i = 0; i < 12; i++) details.push([i % 2 ? M.prop : M.darkSteel, -18 + i * 3.25, 45, 19, 1.5, 1, 8]);
      details.push([M.white, -34, 43, -10, 17, 1.2, 13], [M.cyan, -34, 44, -10, 14, 0.35, 10], [M.darkSteel, 32, 44, 13, 11, 4, 9]);
      for (let i = 0; i < 3; i++) mesh(g, G.cyl, i === 1 ? M.amber : M.cyan, 29 + i * 3, 47, 13, 1.2, 0.8, 1.2);
      for (const x of [-45, 45]) mesh(g, G.cyl, M.cyan, x, 43, -26, 1.5, 2, 1.5);
      for (const x of [-27, 0, 27]) {
        box(g, M.panel, x, 13, -24, 23, 13, 1.8);
        box(g, M.darkSteel, x, 16, -25.2, 8, 1.2, 0.7);
      }
      box(g, M.rubber, 0, 6, 0, 67, 4, 38);
      for (let x = -27; x <= 27; x += 18) box(g, M.steel, x, 4, 0, 2, 1.5, 30);
      for (const x of [-46, 46]) for (const z of [-23, 23]) details.push([M.darkSteel, x, 2, z, 7, 3, 7]);
      addBoxes(g, details);
      return g;
    }
    function serverRack(parent, seed = 0) {
      const g = group(parent);
      g.userData.clearanceUnit = true;
      box(g, M.darkSteel, 0, 98, 0, 80, 196, 58);
      box(g, M.steel, 0, 98, -30, 76, 190, 3);
      for (let y = 18; y < 184; y += 30) {
        box(g, M.rubber, 0, y, 3, 70, 23, 4);
        box(g, M.steel, 0, y + 11, 6, 72, 2, 2);
        for (let x = -27; x <= 27; x += 9) {
          box(g, M.darkSteel, x, y, 6, 5, 11, 1.4);
          if ((Math.round(y / 30) + Math.round(x) + seed) % 3 === 0) mesh(g, G.sphere, M.cyan, x, y, 7, 1.7);
        }
        box(g, M.amber, -34, y + 6, 6, 2, 3, 1.5);
      }
      for (const x of [-36, 36]) box(g, M.steel, x, 99, 0, 3, 198, 62);
      return g;
    }
    function rackBay(parent, seed = 0) {
      const g = group(parent);
      g.userData.clearanceUnit = true;
      const stock = [];
      for (const x of [-68, 68]) {
        box(g, M.darkSteel, x, 153, 0, 7, 306, 8);
        box(g, M.steel, x, 153, 5, 2, 292, 2);
        for (const y of [30, 100, 170, 240]) {
          box(g, M.steel, x, y, 0, 8, 4, 72);
          mesh(g, G.sphere, M.amber, x, y + 7, 0, 2.2);
        }
      }
      for (const y of [30, 100, 170, 240]) {
        box(g, M.darkSteel, 0, y, 0, 136, 7, 70);
        for (let j = 0; j < 3; j++) {
          const x = -43 + j * 43, h = 24 + rand(j, seed) * 25, material = (j + Math.floor(y / 70) + seed) % 4 === 0 ? M.deck : j === 1 ? M.prop : M.panel;
          stock.push([material, x, y + 10 + h / 2, 0, 34, h, 48], [M.rubber, x, y + 12 + h, 0, 28, 3, 40]);
          stock.push([M.darkSteel, x, y + 12 + h / 2, 24, 25, h * 0.48, 1.4], [M.steel, x - 11, y + 12 + h * 0.25, 25, 4, 2, 1.2]);
          if ((j + Math.round(y) + seed) % 2 === 0) stock.push([M.amber, x + 11, y + 12 + h * 0.25, 25, 3, 2, 1.2]);
        }
        for (let crate = 0; crate < 4; crate++) {
          const x = -48 + crate % 2 * 96, z = crate < 2 ? -25 : 25;
          if ((crate + Math.round(y / 70) + seed) % 3 !== 0) stock.push([crate % 2 ? M.deck : M.prop, x, y + 13, z, 27, 17, 25], [M.darkSteel, x, y + 22, z, 29, 1.3, 27], [M.steel, x, y + 13, z + 13.2, 9, 5, 0.7]);
        }
      }
      for (const y of [64, 134, 204, 274]) for (const x of [-68, 68]) beam(g, [x, y - 26, -34], [x, y + 26, 34], 1.7, M.steel);
      addBoxes(g, stock);
      return g;
    }
    function windowBay(parent, seed = 0) {
      const g = group(parent);
      g.userData.clearanceUnit = true;
      box(g, M.darkSteel, 0, 174, 0, 310, 348, 12);
      for (const x of [-145, -72, 0, 72, 145]) {
        box(g, M.steel, x, 174, 7, 5, 340, 7);
        box(g, M.steel, x, 174, 11, 1.5, 334, 1);
        for (const y of [74, 274]) box(g, M.steel, x, y, 8, 70, 5, 8);
      }
      for (let j = 0; j < 4; j++) {
        const x = -109 + j * 72;
        box(g, M.glass, x, 174, 3, 62, 187, 2);
        box(g, M.steel, x, 174, 5, 64, 189, 1);
      }
      box(g, M.steel, 0, 56, 11, 300, 5, 8);
      box(g, M.steel, 0, 292, 11, 300, 5, 8);
      for (let x = -120; x <= 120; x += 40) {
        box(g, M.rubber, x, 28, 15, 18, 6, 5);
      }
      return g;
    }
    function wallSection(parent, side, seed = 0) {
      const g = group(parent);
      g.userData.clearanceUnit = true;
      g.userData.wallSection = true;
      g.rotation.y = routeAngle(seed * 405 + 210, side);
      const bayWall = mesh(g, geo("hangar-wall-panel", () => new THREE2.PlaneGeometry(405, 540)), hangarWallMat, 0, 270, 0);
      bayWall.castShadow = false;
      for (const x of [-198, 0, 198]) {
        box(g, M.darkSteel, x, 270, 4, 10, 540, 14);
        box(g, M.steel, x, 270, 12, 4, 536, 4);
      }
      box(g, M.steel, 0, 14, 6, 405, 28, 18);
      box(g, M.cyan, 0, 286, 8, 390, 2.2, 1.5);
      if (side < 0) {
        for (const sx of [-95, 95]) {
          const beamMesh = mesh(g, geo("clerestory-shaft", () => new THREE2.PlaneGeometry(115, 420)), shaftMat, sx, 250, 95);
          beamMesh.rotation.x = -0.45;
          beamMesh.rotation.z = -0.18;
          beamMesh.castShadow = false;
          beamMesh.receiveShadow = false;
          beamMesh.userData.noBatch = true;
        }
      }
      if (seed === 0 && side > 0) {
        const cx = 64, cy = 128;
        box(g, M.darkSteel, cx, cy, 18, 118, 72, 20);
        box(g, M.steel, cx, cy + 36, 18, 120, 4, 22);
        const mon = mesh(g, geo("wall-telemetry-right", () => new THREE2.PlaneGeometry(1, 1)), screenMaterials[1], cx, cy + 2, 28.6, 102, 56, 1);
        mon.castShadow = false;
      } else if (seed === 0 && side < 0) {
        const cx = 92, cy = 103;
        box(g, M.darkSteel, cx, cy, 20, 102, 82, 34);
        box(g, M.steel, cx, cy + 40, 20, 104, 4, 36);
        box(g, M.core, cx, cy + 8, 38, 78, 42, 2);
        const monitor = mesh(g, geo("wall-telemetry-plane", () => new THREE2.PlaneGeometry(1, 1)), screenMaterials[2], cx, cy + 9, 39.6, 70, 36, 1);
        monitor.castShadow = false;
      }
      return g;
    }
    function cabinetSection(parent, side, seed = 0) {
      const g = group(parent);
      g.userData.clearanceUnit = true;
      g.userData.floorFixture = true;
      g.userData.wallSection = true;
      g.rotation.y = routeAngle(0, side);
      box(g, M.darkSteel, 0, 39, 0, 82, 78, 48);
      box(g, M.panel, 0, 77, 0, 84, 5, 50);
      box(g, M.steel, 0, 3, 0, 84, 6, 50);
      for (const x of [-39, 39]) {
        box(g, M.steel, x, 41, 0, 3, 68, 49);
        for (const y of [18, 38, 58]) box(g, M.rubber, x * 0.58, y, 25, 22, 8, 1.8);
      }
      box(g, M.core, 0, 49, 24, 66, 48, 2.2);
      box(g, M.steel, 0, 72, 25.4, 66, 1.5, 1.1);
      const screenFace = mesh(g, geo("cabinet-console-plane", () => new THREE2.PlaneGeometry(1, 1)), screenMaterials[(seed + 2) % screenMaterials.length], 0, 57, 25.5, 53, 23);
      screenFace.castShadow = false;
      for (let i = 0; i < 5; i++) box(g, i === 0 ? M.white : M.darkSteel, -25 + i * 12.5, 34, 25.5, 6, 5, 1.2);
      for (const x of [-19, 0, 19]) {
        box(g, M.rubber, x, 25, 25.2, 11, 5, 1.5);
        box(g, M.steel, x, 29, 25.2, 1.2, 5, 1.2);
      }
      box(g, M.darkSteel, -29, 58, 25.6, 2, 26, 1);
      box(g, M.darkSteel, 29, 58, 25.6, 2, 26, 1);
      for (let x = -34; x <= 34; x += 17) mesh(g, G.cyl, M.white, x, 78, 0, 1.2, 1.2, 1.2);
      return g;
    }
    function turbine(parent) {
      const g = group(parent);
      g.userData.clearanceUnit = true;
      box(g, M.darkSteel, 0, 24, 0, 118, 12, 92);
      box(g, M.deck, 0, 32, 0, 110, 5, 84);
      for (const x of [-47, 47]) for (const z of [-34, 34]) box(g, M.steel, x, 14, z, 7, 28, 7);
      mesh(g, G.cyl, M.darkSteel, 0, 78, 0, 29, 56, 29);
      mesh(g, G.torus, M.cyan, 0, 78, 0, 31, 31, 1.8).rotation.x = Math.PI / 2;
      for (let i = 0; i < 7; i++) {
        const a = i / 7 * Math.PI * 2, blade = box(g, M.steel, Math.cos(a) * 16, 78, Math.sin(a) * 16, 26, 3, 8);
        blade.rotation.y = -a;
      }
      const hub = mesh(g, G.cyl, M.white, 0, 78, 0, 8, 42, 8);
      hub.rotation.z = Math.PI / 2;
      box(g, M.amber, 0, 40, -48, 22, 2, 2);
      return g;
    }
    function workDrone(parent) {
      const g = group(parent);
      g.userData.clearanceUnit = true;
      g.userData.showcaseDrone = true;
      for (const x of [-48, 48]) beam(g, [x, 23, -31], [x, 23, 31], 2.2, M.white);
      for (const z of [-31, 31]) beam(g, [-48, 23, z], [48, 23, z], 2.2, M.white);
      for (const x of [-1, 1]) for (const z of [-1, 1]) {
        beam(g, [x * 7, 24, z * 6], [x * 59, 21, z * 38], 2.6, M.white);
        beam(g, [x * 20, 17, z * 18], [x * 20, 8, z * 18], 1.7, M.darkSteel);
      }
      box(g, M.core, 0, 30, 0, 40, 12, 24);
      box(g, M.darkSteel, -2, 37, 0, 32, 4, 18);
      box(g, M.orange, -13, 36, 0, 3, 3, 20);
      box(g, M.orange, 13, 36, 0, 3, 3, 20);
      for (const s of [-1, 1]) {
        beam(g, [s * 8, 36, -6], [s * 28, 31, -16], 1.1, M.darkSteel);
        beam(g, [s * 8, 36, 6], [s * 27, 30, 15], 1.1, M.steel);
      }
      const loom = geo("prototype-power-loom", () => new THREE2.TubeGeometry(
        new THREE2.CatmullRomCurve3([[-18, 33, -10], [-19, 40, -11], [-12, 44, -4], [-8, 43, 7], [2, 37, 11]].map((v) => new THREE2.Vector3(...v))),
        14,
        1.15,
        5,
        false
      ));
      mesh(g, loom, M.orange);
      mesh(g, loom, M.darkSteel, 4, 0, -3);
      const propeller = geo("prototype-propeller-blade", () => {
        const blade = new THREE2.Shape();
        blade.moveTo(0, -0.7);
        blade.quadraticCurveTo(8, -4.5, 22, -1.8);
        blade.quadraticCurveTo(20, 0.35, 12, 0.95);
        blade.lineTo(0, 1);
        blade.closePath();
        const part = new THREE2.ExtrudeGeometry(blade, { depth: 0.65, bevelEnabled: false, curveSegments: 4 });
        return part.rotateX(-Math.PI / 2);
      });
      for (const side of [-1, 1]) for (const front of [-1, 1]) {
        const x = side * 61, z = front * 40;
        beam(g, [side * 9, 24, front * 7], [x, 21, z], 2.8, M.white);
        mesh(g, G.cyl, M.core, x, 20, z, 6.8, 8, 6.8);
        mesh(g, G.cyl, M.darkSteel, x, 24, z, 2.5, 1.4, 2.5);
        for (const angle of [0, Math.PI]) {
          const blade = mesh(g, propeller, M.rubber, x, 25, z);
          blade.rotation.y = side * front * 0.36 + angle;
          blade.userData.rotorBlade = side * front;
          blade.userData.restAngle = blade.rotation.y;
        }
        beam(g, [x * 0.78, 18, z * 0.78], [x * 0.78, 7, z * 0.78], 1.2, M.darkSteel);
      }
      for (const x of [-38, 38]) beam(g, [x, 9, -28], [x, 9, 28], 1.8, M.darkSteel);
      for (const x of [-38, 38]) for (const z of [-23, 23]) beam(g, [x, 8, z], [x, 3, z], 1.4, M.steel);
      const camera = mesh(g, G.sphere, M.darkSteel, 0, 26, -20, 4.4, 3.3, 4.8);
      camera.rotation.x = 0.18;
      mesh(g, G.sphere, M.core, 0, 26, -23, 1.6, 1.6, 1.2);
      return g;
    }
    function bench(parent, seed = 0) {
      const g = group(parent);
      g.userData.clearanceUnit = true;
      box(g, M.darkSteel, 0, 24, 0, 168, 5, 76);
      box(g, M.deck, 0, 29, 0, 174, 5, 82);
      for (const x of [-76, 76]) for (const z of [-32, 32]) box(g, M.steel, x, 13, z, 5, 26, 5);
      for (let i = 0; i < 4; i++) {
        const x = -57 + i * 38;
        box(g, M.prop, x, 37, -18, 22, 9, 20);
        box(g, M.darkSteel, x, 42, -18, 15, 2, 14);
        mesh(g, G.sphere, i % 2 ? M.cyan : M.amber, x, 45, -18, 2);
      }
      box(g, M.rubber, -3, 38, 22, 56, 2, 23);
      for (let i = 0; i < 8; i++) box(g, M.steel, -27 + i * 7.5, 40, 22, 1.3, 2, 18);
      box(g, M.darkSteel, 7, 52, 5, 132, 34, 100);
      box(g, M.deck, 7, 71, 5, 140, 5, 108);
      for (const x of [-49, 63]) for (const z of [-36, 46]) box(g, M.steel, x, 28, z, 6, 56, 6);
      const drone = workDrone(g);
      drone.position.set(7, 71, 5);
      drone.scale.setScalar(1.34);
      screen(g, 52, 111, 56, 58, 26, seed);
      beam(g, [-52, 30, -20], [-48, 54, -7], 2, M.steel);
      mesh(g, G.cyl, M.amber, -48, 57, -7, 4, 3, 4);
      return g;
    }
    function lightRail(parent, a, b) {
      beam(parent, a, b, 1.7, M.cyan);
    }
    function makeStaticProps(chunk, index) {
      for (const side of [-1, 1]) {
        const server = serverRack(chunk, index + side);
        const sp = place(index, 180 + side * 24, side, 235);
        server.position.set(sp[0], -150, sp[1]);
        server.scale.setScalar(0.88);
        server.userData.clearanceSide = side;
        const desk = workstation(chunk, index + side);
        const dp = place(index, 360, side, 225);
        desk.position.set(dp[0], -150, dp[1]);
        desk.scale.setScalar(0.92);
        desk.userData.clearanceSide = side;
      }
      const turbineRig = turbine(chunk);
      const tp = place(index, 220, -1, 250);
      turbineRig.position.set(tp[0], -150, tp[1]);
      turbineRig.scale.setScalar(1.12);
      turbineRig.userData.clearanceSide = -1;
    }
    const hatchSteel = mat({ color: "#667785", metalness: 0.49, roughness: 0.56 });
    const floorPaint = mat({ color: "#b59a64", metalness: 0.04, roughness: 0.8 });
    function addFloorDetails(chunk, index) {
      const hatch = place(index, 212, -1, 136);
      const x = Math.floor(hatch[0] / 120) * 120 + 60, z = Math.floor(hatch[1] / 120) * 120 + 60;
      const cover = group(chunk, x, -150, z);
      cover.name = "Flush electrical service hatch";
      box(cover, M.rubber, 0, 0.63, 0, 106, 1.2, 82);
      box(cover, hatchSteel, 0, 1.48, 0, 103, 0.7, 79);
      for (const side of [-1, 1]) {
        box(cover, floorPaint, side * 44, 2.02, 0, 2.3, 0.33, 57);
        for (let i = 0; i < 3; i++) box(cover, floorPaint, side * (24 + i * 5), 2.02, side * 28, 2.5, 0.33, 9);
        for (const end of [-1, 1]) mesh(cover, G.cyl, M.core, side * 43, 2.04, end * 32, 1.5, 0.44, 1.5);
      }
      box(cover, M.core, 0, 2.02, -27, 13, 0.42, 2);
      const drain = place(index, 303, 1, 135);
      const gx = Math.round(drain[0] / 120) * 120, gz = Math.round(drain[1] / 120) * 120;
      const trench = group(chunk, gx, -150, gz);
      box(trench, M.core, 0, 0.63, 0, 96, 1.2, 18);
      for (let i = 0; i < 12; i++) box(trench, M.darkSteel, -44 + i * 8, 1.5, 0, 3, 0.72, 15);
    }
    function addWarehouseAndShowcase(chunk, index) {
      const walls = group(chunk);
      if (index >= 0) {
        // Enclose both sides of the hangar bay cleanly with textured aerospace walls
        for (const side of [-1, 1]) {
          const advance = 210, wall = wallSection(walls, side, index), wp = place(index, advance, side, side < 0 ? 295 : 350);
          wall.rotation.y = routeAngle(index * 405 + advance, side);
          wall.position.set(wp[0], -150, wp[1]);
          wall.userData.clearanceSide = side;
        }
        clearWallRoute(walls);
      }
      for (const side of [-1, 1]) {
        const advance = 200, cabinet = cabinetSection(chunk, side, index), p = place(index, advance, side, 78);
        cabinet.rotation.y = routeAngle(index * 405 + advance, side);
        cabinet.position.set(p[0], -150, p[1]);
      }
      // Subtle translucent pit mist plane hovering over lower floor plates
      const mist = mesh(chunk, geo("pit-mist-band", () => new THREE2.PlaneGeometry(560, 410)), pitMistMat, index * 405 + 200, -112, index * 405 + 200);
      mist.rotation.x = -Math.PI / 2;
      mist.rotation.z = Math.PI / 4;
      mist.castShadow = false;
      mist.receiveShadow = false;
      mist.userData.noBatch = true;
      addFloorDetails(chunk, index);
    }
    const clerestory = mat({ color: "#cdd8da", emissive: "#c5d0cf", emissiveIntensity: 0.63, roughness: 0.56 });
    function addOuterHall(chunk, index) {
      const axis = (index + 0.5) * 405, span = 405 * Math.SQRT2;
      for (const [lateral, yaw] of [[outerLeft, -Math.PI / 4], [outerRight, 3 * Math.PI / 4]]) {
        const bay = group(chunk, axis + lateral, -150, axis - lateral);
        bay.rotation.y = yaw;
        // Open-air cliffside workshop guardrail so Enshi karst canyon sky stays clearly visible
        box(bay, M.concrete, 0, 18, 0, span, 36, 12);
        box(bay, M.darkSteel, 0, 38, 4, span, 4, 4);
      }
    }
    const createLanding = createLabTestPads(THREE2, { geo, mat, mesh, box, beam, roundedPad, G, M, screenMaterials });
    function populate(chunk, index) {
      makeStaticProps(chunk, index);
      clearRoute(chunk);
      addWarehouseAndShowcase(chunk, index);
      addOuterHall(chunk, index);
    }
    const floorKit = createLabFloor(THREE2, scene), exhaust = createLabExhaust(THREE2, scene, LAB_EXHAUST, LAB_EXHAUST_DIRECTION);
    const calibration = createLabCalibration(THREE2, scene, { G, M, workDrone });
    let hoverBoard = null;
    function update(time, enabled, platforms, getVisual, lab, whale, finale) {
      floorKit.floor.visible = enabled;
      exhaust.update(time, enabled, platforms, getVisual);
      calibration.update(time, enabled, platforms, getVisual, lab);
      if (hoverBoard) hoverBoard.visible = false;
      if (!enabled) return;
      if (lab?.hoverboardDash && whale?.visible) {
        if (!hoverBoard) {
          hoverBoard = new THREE2.Group();
          const frameMat = new THREE2.MeshStandardMaterial({ color: "#eff4f8", metalness: 0.25, roughness: 0.3 });
          const coreMat = new THREE2.MeshStandardMaterial({ color: "#1d252d", metalness: 0.55, roughness: 0.42 });
          const arcMat = new THREE2.MeshBasicMaterial({ color: "#58f2ff", transparent: true, opacity: 0.78 });
          materials.add(frameMat, coreMat, arcMat);
          // White tubular frame Hoverboard 2.0 inspired by Image 3
          const deck = new THREE2.Mesh(new THREE2.BoxGeometry(28, 4.5, 22), coreMat);
          hoverBoard.add(deck);
          for (const sz of [-13, 13]) {
            const rail = new THREE2.Mesh(new THREE2.BoxGeometry(50, 2.8, 3.2), frameMat);
            rail.position.set(0, 0.4, sz);
            hoverBoard.add(rail);
          }
          for (const sx of [-24, 24]) {
            const bar = new THREE2.Mesh(new THREE2.BoxGeometry(3.2, 2.8, 29), frameMat);
            bar.position.set(sx, 0.4, 0);
            hoverBoard.add(bar);
          }
          for (const bx of [-7, 7]) {
            const pad = new THREE2.Mesh(new THREE2.BoxGeometry(7, 2.6, 12), coreMat);
            pad.position.set(bx, 3.2, 0);
            hoverBoard.add(pad);
          }
          for (let i = 0; i < 4; i++) for (const sz of [-1, 1]) {
            const px = (i - 1.5) * 14, pz = sz * 18;
            const arm = new THREE2.Mesh(new THREE2.BoxGeometry(2.2, 1.8, 8), coreMat);
            arm.position.set(px, 0, sz * 14);
            const hub = new THREE2.Mesh(new THREE2.CylinderGeometry(2.2, 2.2, 3, 10), coreMat);
            hub.position.set(px, 0.2, pz);
            const rotor = new THREE2.Mesh(new THREE2.CylinderGeometry(5.2, 5.2, 1.1, 12), arcMat);
            rotor.position.set(px, -1.8, pz);
            hoverBoard.add(arm, hub, rotor);
          }
          scene.add(hoverBoard);
        }
        hoverBoard.visible = true;
        hoverBoard.position.set(whale.x, whale.y - 3, whale.z);
        hoverBoard.rotation.y = Math.PI / 4 + Math.sin(time * 7) * 0.08;
      }
    }
    function dispose() {
      calibration.dispose();
      exhaust.dispose();
      floorKit.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    }
    return { setRoute, populate, createLanding, prepare: floorKit.prepare, update, dispose };
  }
  var init_world_laboratory = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/world-laboratory.js"() {
      init_world_clearance();
      init_lab_floor();
      init_lab_exhaust();
      init_lab_calibration();
      init_lab_test_pads();
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/world-scenery.js
  var world_scenery_exports = {};
  __export(world_scenery_exports, {
    createSceneryKit: () => createSceneryKit
  });
  function createSceneryKit(THREE2) {
    const geometries = /* @__PURE__ */ new Set(), materials = /* @__PURE__ */ new Set(), textures = /* @__PURE__ */ new Set();
    const moving = /* @__PURE__ */ new Set();
    const rnd = (a, b = 0) => {
      const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };
    const geo = (g) => (geometries.add(g), g);
    const mat = (p) => {
      const m = new THREE2.MeshStandardMaterial(p);
      materials.add(m);
      return m;
    };
    const physical = (p) => {
      const m = new THREE2.MeshPhysicalMaterial(p);
      materials.add(m);
      return m;
    };
    const basic = (p) => {
      const m = new THREE2.MeshBasicMaterial(p);
      materials.add(m);
      return m;
    };
    const shapeTexture = (size, draw) => {
      try {
        const c = host.createCanvas();
        c.width = c.height = size;
        draw(c.getContext("2d"), size);
        const t = host.canvasTexture(THREE2, c);
        t.colorSpace = THREE2.SRGBColorSpace;
        t.anisotropy = 4;
        textures.add(t);
        return t;
      } catch (_err) {
        const t = new THREE2.DataTexture(
          new Uint8Array([255, 255, 255, 0, 255, 255, 255, 0, 255, 255, 255, 0, 255, 255, 255, 0]),
          2,
          2,
          THREE2.RGBAFormat
        );
        t.colorSpace = THREE2.SRGBColorSpace;
        t.needsUpdate = true;
        textures.add(t);
        return t;
      }
    };
    const stoneMap = shapeTexture(512, (c, n) => {
      c.fillStyle = "#bfc6cd";
      c.fillRect(0, 0, n, n);
      for (let row = 0; row < 8; row++) for (let col = -1; col < 8; col++) {
        const x = col * 80 + row % 2 * 40, y = row * 64, v = 175 + Math.floor(rnd(row, col) * 35);
        c.fillStyle = `rgb(${v},${v + 3},${v + 6})`;
        c.fillRect(x + 1.5, y + 1.5, 77, 61);
        c.strokeStyle = "rgba(247,251,255,.19)";
        c.lineWidth = 1;
        c.strokeRect(x + 2.5, y + 2.5, 75, 59);
      }
      for (let i = 0; i < 3600; i++) {
        const x = rnd(i, 2) * n, y = rnd(i, 5) * n;
        c.fillStyle = i % 2 ? "rgba(255,255,255,.035)" : "rgba(16,32,47,.025)";
        c.fillRect(x, y, 1 + rnd(i, 7) * 3, 1);
      }
    });
    stoneMap.wrapS = stoneMap.wrapT = THREE2.RepeatWrapping;
    const roofMap = shapeTexture(512, (c, n) => {
      c.fillStyle = "#a3b5b0";
      c.fillRect(0, 0, n, n);
      for (let y = 0; y < n; y += 32) for (let x = 0; x < n; x += 32) {
        const v = 190 + Math.floor(rnd(x, y) * 28);
        c.fillStyle = `rgb(${v - 9},${v},${v - 2})`;
        c.fillRect(x + 1, y + 1, 30, 30);
        c.fillStyle = "rgba(32,54,55,.16)";
        c.fillRect(x + 29, y, 2, 32);
        c.fillStyle = "rgba(255,255,255,.15)";
        c.fillRect(x + 2, y + 1, 1, 29);
      }
    });
    roofMap.wrapS = roofMap.wrapT = THREE2.RepeatWrapping;
    const woodMap = shapeTexture(256, (c, n) => {
      c.fillStyle = "#d5b7a0";
      c.fillRect(0, 0, n, n);
      for (let i = 0; i < 120; i++) {
        c.strokeStyle = `rgba(63,29,17,${0.018 + rnd(i, 8) * 0.04})`;
        c.lineWidth = 0.3 + rnd(i, 5) * 1.5;
        c.beginPath();
        const x = rnd(i, 12) * n;
        c.moveTo(x, 0);
        c.bezierCurveTo(x + 11, 70, x - 8, 170, x + 2, 256);
        c.stroke();
      }
    });
    const snowMap = shapeTexture(256, (c, n) => {
      c.fillStyle = "#fafcff";
      c.fillRect(0, 0, n, n);
      for (let i = 0; i < 3e3; i++) {
        c.fillStyle = `rgba(133,171,198,${0.025 + rnd(i, 32) * 0.035})`;
        c.beginPath();
        c.arc(rnd(i, 1) * n, rnd(i, 2) * n, 0.3 + rnd(i, 3) * 0.8, 0, Math.PI * 2);
        c.fill();
      }
    });
    function bevelBox(radius = 0.06) {
      const g = new THREE2.BoxGeometry(1, 1, 1, 4, 4, 4), p = g.attributes.position;
      const values = [-0.5, -0.5 + radius, 0, 0.5 - radius, 0.5];
      const v = new THREE2.Vector3(), inner = new THREE2.Vector3(), normal = new THREE2.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.set(values[Math.round((p.getX(i) + 0.5) * 4)], values[Math.round((p.getY(i) + 0.5) * 4)], values[Math.round((p.getZ(i) + 0.5) * 4)]);
        inner.copy(v).clampScalar(-0.5 + radius, 0.5 - radius);
        normal.copy(v).sub(inner).normalize();
        v.copy(inner).addScaledVector(normal, radius);
        p.setXYZ(i, v.x, v.y, v.z);
        g.attributes.normal.setXYZ(i, normal.x, normal.y, normal.z);
      }
      return geo(g);
    }
    const G = {
      box: geo(new THREE2.BoxGeometry()),
      bevel: bevelBox(),
      sphere: geo(new THREE2.SphereGeometry(1, 20, 12)),
      cylinder: geo(new THREE2.CylinderGeometry(1, 1, 1, 24, 1)),
      ring: geo(new THREE2.TorusGeometry(1, 0.028, 6, 48)),
      plane: geo(new THREE2.PlaneGeometry(1, 1)),
      petal: geo(new THREE2.SphereGeometry(1, 12, 8))
    };
    const M = {
      snow: mat({ color: "#effaff", map: snowMap, roughness: 0.89, bumpMap: snowMap, bumpScale: 0.08 }),
      ice: physical({ color: "#56b9de", roughness: 0.2, metalness: 0.07, clearcoat: 0.9, clearcoatRoughness: 0.15 }),
      whiteIce: physical({ color: "#b4e6f5", roughness: 0.24, metalness: 0.04, clearcoat: 0.8 }),
      stone: mat({ color: "#b2aea2", map: stoneMap, bumpMap: stoneMap, bumpScale: 0.5, roughness: 0.81 }),
      redwood: mat({ color: "#a94734", map: woodMap, roughness: 0.5 }),
      darkwood: mat({ color: "#502c2a", map: woodMap, roughness: 0.56 }),
      gold: physical({ color: "#d7ae63", metalness: 0.78, roughness: 0.3 }),
      roof: physical({ color: "#2c7773", map: roofMap, roughness: 0.42, metalness: 0.12, clearcoat: 0.24 }),
      roofLight: mat({ color: "#639b8d", roughness: 0.48 }),
      lamp: mat({ color: "#ffe2a2", emissive: "#ffae43", emissiveIntensity: 1.7, roughness: 0.3 }),
      pink: physical({ color: "#f4aec8", roughness: 0.39, clearcoat: 0.24 }),
      leaf: physical({ color: "#3f8f78", roughness: 0.47, clearcoat: 0.35 }),
      darkStone: physical({ color: "#384351", map: stoneMap, bumpMap: stoneMap, bumpScale: 0.48, roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.27 }),
      darkMetal: physical({ color: "#4c5663", metalness: 0.76, roughness: 0.29 }),
      bronze: physical({ color: "#a28b62", metalness: 0.8, roughness: 0.35 }),
      glass: physical({ color: "#153448", metalness: 0.3, roughness: 0.12, clearcoat: 1 }),
      blueLight: mat({ color: "#b1f6ff", emissive: "#58cfff", emissiveIntensity: 2.2, roughness: 0.25 }),
      chrome: physical({ color: "#e5edf5", metalness: 1, roughness: 0.13, clearcoat: 1, envMapIntensity: 1.9, iridescence: 1, iridescenceIOR: 1.45, iridescenceThicknessMinimum: 80, iridescenceThicknessMaximum: 740, side: THREE2.DoubleSide }),
      white: physical({ color: "#f2faff", metalness: 0.12, roughness: 0.27, clearcoat: 0.6 }),
      cyan: physical({ color: "#2fb8f1", metalness: 0.35, roughness: 0.22, clearcoat: 0.8 })
    };
    function mesh(parent, geometry, material, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) {
      const m = new THREE2.Mesh(geometry, material);
      m.position.set(x, y, z);
      m.scale.set(sx, sy, sz);
      m.castShadow = !material.transparent;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    }
    function block(parent, material, x, y, z, sx, sy, sz, soft = false) {
      return mesh(parent, soft ? G.bevel : G.box, material, x, y, z, sx, sy, sz);
    }
    function group(parent, x = 0, y = 0, z = 0, scale = 1) {
      const g = new THREE2.Group();
      g.position.set(x, y, z);
      g.scale.setScalar(scale);
      parent.add(g);
      return g;
    }
    function tube(points, radius, segments = 28) {
      return geo(new THREE2.TubeGeometry(new THREE2.CatmullRomCurve3(points.map((p) => new THREE2.Vector3(...p))), segments, radius, 6, false));
    }
    const glowMap = shapeTexture(128, (c, n) => {
      const g = c.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.15, "rgba(255,255,255,.55)");
      g.addColorStop(0.6, "rgba(255,255,255,.08)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = g;
      c.fillRect(0, 0, n, n);
    });
    const glowMaterials = /* @__PURE__ */ new Map();
    function glow(parent, color, x, y, z, size, opacity = 0.5) {
      const key = color + opacity;
      if (!glowMaterials.has(key)) {
        const m = new THREE2.SpriteMaterial({ map: glowMap, color, transparent: true, opacity, depthWrite: false, blending: THREE2.AdditiveBlending });
        materials.add(m);
        glowMaterials.set(key, m);
      }
      const s = new THREE2.Sprite(glowMaterials.get(key));
      s.position.set(x, y, z);
      s.scale.set(size, size, 1);
      parent.add(s);
      return s;
    }
    function islandGeometry(profile, seed = 2) {
      const positions = [], uvs = [], indices = [], segments = 48;
      for (let j = 0; j < profile.length; j++) for (let i = 0; i <= segments; i++) {
        const a = i / segments * Math.PI * 2, [r, y] = profile[j], wave = 1 + 0.055 * Math.sin(a * 5 + seed) + 0.035 * Math.cos(a * 3 - seed);
        positions.push(Math.cos(a) * r * wave, y, Math.sin(a) * r * wave);
        uvs.push(i / segments, j / (profile.length - 1));
        if (j && i) {
          const a0 = j * (segments + 1) + i, b = a0 - segments - 1;
          indices.push(a0, b, a0 - 1, b, b - 1, a0 - 1);
        }
      }
      const g = new THREE2.BufferGeometry();
      g.setAttribute("position", new THREE2.Float32BufferAttribute(positions, 3));
      g.setAttribute("uv", new THREE2.Float32BufferAttribute(uvs, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      return geo(g);
    }
    const iceShelfGeo = islandGeometry([[0, -0.38], [0.7, -0.38], [0.89, -0.27], [1, -0.04], [0.99, 0.17], [0.9, 0.29], [0, 0.29]]);
    const snowShelfGeo = islandGeometry([[0, 0], [0.88, 0], [1, 0.06], [1.025, 0.15], [0.98, 0.25], [0.83, 0.31], [0, 0.33]]);
    function addIceShelf(parent, x, z, scale = 1) {
      const g = group(parent, x, -21, z, scale);
      mesh(g, iceShelfGeo, M.ice, 0, 0, 0, 84, 44, 62);
      mesh(g, snowShelfGeo, M.snow, 0, 1, 0, 84, 36, 62);
      for (let i = 0; i < 7; i++) {
        const a = i / 7 * Math.PI * 2 + 0.3;
        const icicle = mesh(g, G.sphere, M.whiteIce, Math.cos(a) * 77, -3, Math.sin(a) * 56, 2.2, 9 + rnd(i, 12) * 10, 2.7);
        icicle.rotation.z = Math.sin(a) * 0.14;
      }
      return g;
    }
    function terrainGeometry(seed, snowy) {
      const positions = [], colors = [], indices = [], n = 40, m = 24;
      const snow = new THREE2.Color(snowy ? "#f6fbff" : "#a8c5e6"), rock = new THREE2.Color(snowy ? "#69aecb" : "#3e608f"), c = new THREE2.Color();
      for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
        const x = i / n * 2 - 1, z = j / m * 2 - 1;
        const e = Math.max(0, 1 - Math.pow(Math.abs(x), 1.55)) * Math.max(0, 1 - Math.pow(Math.abs(z), 1.7));
        const ridge = 0.44 + 0.25 * Math.cos(x * 9 + z * 4 + seed) + 0.14 * Math.sin(x * 18 - z * 7) + 0.065 * Math.cos(x * 33 + z * 21);
        const y = e * (0.38 + Math.abs(ridge)) + 0.025 * Math.sin(x * 26 + z * 19) * e;
        positions.push(x, y, z);
        const h = Math.min(1, Math.max(0, y * 0.93 + 0.18 + Math.sin(x * 23 + z * 7) * 0.11));
        c.copy(rock).lerp(snow, h);
        colors.push(c.r, c.g, c.b);
        if (i && j) {
          const a = j * (n + 1) + i, b = a - n - 1;
          indices.push(a, b, a - 1, b, b - 1, a - 1);
        }
      }
      const g = new THREE2.BufferGeometry();
      g.setAttribute("position", new THREE2.Float32BufferAttribute(positions, 3));
      g.setAttribute("color", new THREE2.Float32BufferAttribute(colors, 3));
      g.setIndex(indices);
      g.computeVertexNormals();
      return geo(g);
    }
    const terrainSnow = terrainGeometry(2, true), terrainBlue = terrainGeometry(4, false);
    const terrainMat = mat({ vertexColors: true, roughness: 0.87 });
    const cliffGeo = islandGeometry([[0, -0.55], [0.8, -0.55], [0.98, -0.42], [1, 0.15], [0.94, 0.4], [0.65, 0.47], [0, 0.47]], 7);
    function glacier(parent, x, z, s, seed) {
      const g = group(parent, x, -41, z, s);
      g.rotation.y = seed * 0.7;
      mesh(g, cliffGeo, M.ice, 0, 42, 0, 105, 155, 77);
      mesh(g, snowShelfGeo, M.snow, 0, 102, 0, 98, 45, 73);
      for (let i = 0; i < 6; i++) {
        block(g, M.whiteIce, -77 + i * 29, 27 + rnd(i, seed) * 17, -66, 8, 78 + rnd(i, 7) * 22, 6, true).rotation.z = (rnd(i, seed) - 0.5) * 0.15;
      }
    }
    const crystalGeo = geo(new THREE2.LatheGeometry([new THREE2.Vector2(0, -0.5), new THREE2.Vector2(0.33, -0.5), new THREE2.Vector2(0.43, -0.43), new THREE2.Vector2(0.43, 0.23), new THREE2.Vector2(0.37, 0.31), new THREE2.Vector2(0.06, 0.69), new THREE2.Vector2(0, 0.72)], 8));
    const crystalMat = physical({ color: "#6fc6ef", metalness: 0.16, roughness: 0.13, clearcoat: 1, transparent: true, opacity: 0.77, depthWrite: true, envMapIntensity: 1.4 });
    const innerCrystal = physical({ color: "#b1f1ff", metalness: 0.24, roughness: 0.1, emissive: "#1c78b9", emissiveIntensity: 0.3, clearcoat: 1 });
    const cubeMat = physical({ color: "#7dcdf2", metalness: 0.2, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.3, depthWrite: false, envMapIntensity: 1.6, side: THREE2.FrontSide });
    const coreMat = basic({ color: "#e6fcff", toneMapped: false });
    const beamMat = basic({ color: "#7edfff", transparent: true, opacity: 0.12, blending: THREE2.AdditiveBlending, depthWrite: false });
    const crackMap = shapeTexture(1024, (c, n) => {
      c.clearRect(0, 0, n, n);
      c.lineCap = "round";
      const paths = [];
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * Math.PI * 2, points = [[n * 0.5, n * 0.48]];
        for (let j = 1; j < 5; j++) {
          const r = j * n * 0.16;
          points.push([n * 0.5 + Math.cos(a + (rnd(i, j) - 0.5) * 0.2) * r, n * 0.48 + Math.sin(a + (rnd(i + 4, j) - 0.5) * 0.2) * r]);
        }
        paths.push(points);
        for (let j = 1; j < 4; j++) {
          const p = points[j];
          paths.push([p, [p[0] + Math.cos(a + 0.7) * 80, p[1] + Math.sin(a + 0.7) * 80]]);
        }
      }
      for (const [width, opacity] of [[12, 0.06], [5, 0.18], [1.6, 0.93]]) {
        c.strokeStyle = `rgba(200,251,255,${opacity})`;
        c.lineWidth = width;
        for (const path of paths) {
          c.beginPath();
          path.forEach((p, j) => j ? c.lineTo(...p) : c.moveTo(...p));
          c.stroke();
        }
      }
    });
    const crackMat = basic({ map: crackMap, color: "#b9f7ff", transparent: true, blending: THREE2.AdditiveBlending, depthWrite: false, side: THREE2.DoubleSide, toneMapped: false });
    function crystalCluster(parent, x, z, scale, seed) {
      const g = group(parent, x, -22, z, scale);
      mesh(g, iceShelfGeo, M.whiteIce, 0, -6, 0, 65, 24, 49);
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5, h = 55 + rnd(i, seed) * 80;
        const c = group(g, Math.cos(a) * 27, h * 0.38, Math.sin(a) * 20);
        c.rotation.set(Math.sin(a) * 0.19, a, Math.cos(a) * 0.25);
        mesh(c, crystalGeo, crystalMat, 0, 0, 0, 28, h, 30);
        mesh(c, crystalGeo, innerCrystal, 0, 0, 0, 12, h * 0.87, 13);
      }
    }
    function crystalLandmark(parent, x, z, scale = 1) {
      const g = group(parent, x, 136, z, scale);
      g.rotation.set(0.15, 0.36, -0.12);
      mesh(g, G.bevel, cubeMat, 0, 0, 0, 128, 128, 128);
      mesh(g, G.bevel, cubeMat, 0, 0, 0, 107, 107, 107).rotation.y = 0.06;
      for (let i = 0; i < 4; i++) {
        const face = group(g);
        face.rotation.y = i * Math.PI / 2;
        mesh(face, G.plane, crackMat, 0, 0, 64.1, 120, 120, 1);
      }
      const cap = mesh(g, G.plane, crackMat, 0, 64.1, 0, 120, 120, 1);
      cap.rotation.x = -Math.PI / 2;
      mesh(g, G.sphere, coreMat, 0, 0, 0, 12);
      glow(g, "#8de7ff", 0, 0, 0, 155, 0.77);
      const beam = mesh(parent, G.cylinder, beamMat, x, 30, z, 7, 250, 7);
      beam.renderOrder = 2;
      glow(parent, "#5ecfff", x, -30, z, 90, 0.6);
    }
    function lantern(parent, x, y, z, scale = 1) {
      const g = group(parent, x, y, z, scale);
      block(g, M.darkwood, 0, 1, 0, 10, 15, 10, true);
      block(g, M.lamp, 0, 1, 0, 8, 11, 8, true);
      for (const sign of [-1, 1]) {
        block(g, M.gold, sign * 4.5, 1, sign * 4.5, 1, 13, 1);
        block(g, M.darkwood, 0, sign * 7, 0, 12, 2, 12);
      }
      block(g, M.gold, 0, -10, 0, 1, 5, 1);
      glow(g, "#ffbb65", 0, 1, 0, 38, 0.22);
    }
    function buildPalace(parent, x, z, scale, tiers = 2) {
      const house = group(parent, x, -39, z, scale);
      for (let row = 0; row < 4; row++) block(house, M.stone, 0, 4 + row * 6, 0, 175 - row * 13, 6, 132 - row * 9, true);
      for (let row = 0; row < 4; row++) for (let side = -1; side <= 1; side += 2) {
        block(house, M.stone, 0, 3 + row * 4, side * (79 - row * 7), 51, 4, 16);
      }
      for (let tier = 0; tier < tiers; tier++) {
        const p = group(house, 0, 28 + tier * 80, 0, 1 - tier * 0.23);
        block(p, M.darkwood, 0, 23, 0, 112, 48, 74);
        for (const side of [-1, 1]) {
          for (let i = -2; i <= 2; i++) {
            block(p, M.redwood, i * 26, 26, side * 44, 7, 54, 8, true);
            block(p, M.gold, i * 26, 4, side * 44, 9, 3, 10);
            block(p, M.gold, i * 26, 46, side * 44, 11, 4, 11);
            if (i < 2) {
              block(p, M.lamp, i * 26 + 13, 25, side * 38, 18, 29, 2);
              for (let k = -1; k <= 1; k++) block(p, M.darkwood, i * 26 + 13 + k * 5, 25, side * 40, 1.5, 30, 2);
              for (let k = -1; k <= 1; k++) block(p, M.darkwood, i * 26 + 13, 25 + k * 8, side * 40, 19, 1.7, 2);
            }
            for (let j = 0; j < 3; j++) {
              block(p, j % 2 ? M.gold : M.redwood, i * 26, 52 + j * 4, side * (45 + j * 3), 15 - j * 3, 3, 9 + j * 5);
            }
          }
          block(p, M.redwood, 0, 49, side * 44, 121, 5, 9);
          block(p, M.gold, 0, 61, side * 56, 150, 2, 6);
        }
        for (let row = 0; row < 6; row++) {
          const depth = 116 - row * 17, width = 165 - row * 8, y = 62 + row * 5;
          block(p, M.roof, 0, y, 0, width, 5, depth);
          if (row === 0 || row === 5) for (let col = -10; col <= 10; col++) for (const side of [-1, 1]) {
            block(p, col % 3 ? M.roof : M.roofLight, col * 7.5, y + 1.5, side * depth / 2, 6, 2, 5);
          }
        }
        block(p, M.gold, 0, 93, 0, 123, 4, 6, true);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let i = 0; i < 4; i++) {
          block(p, M.roofLight, sx * (75 + i * 4), 65 + i * 4, sz * (53 + i * 2), 10, 4, 9);
        }
        if (tier === 0) for (const side of [-1, 1]) lantern(p, side * 64, 44, -56, 1.1);
      }
      return house;
    }
    const palaceTemplates = /* @__PURE__ */ new Map();
    function bakeGroup(source) {
      source.position.set(0, 0, 0);
      source.updateMatrixWorld(true);
      const buckets = /* @__PURE__ */ new Map(), result = new THREE2.Group();
      const point = new THREE2.Vector3(), normal = new THREE2.Vector3(), normalMatrix = new THREE2.Matrix3();
      source.traverse((object) => {
        if (object.isSprite) {
          const sprite = object.clone();
          object.matrixWorld.decompose(sprite.position, sprite.quaternion, sprite.scale);
          result.add(sprite);
          return;
        }
        if (!object.isMesh) return;
        const material = object.material;
        if (!buckets.has(material)) buckets.set(material, { positions: [], normals: [], uvs: [] });
        const bucket = buckets.get(material), g = object.geometry, p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, ix = g.index;
        normalMatrix.getNormalMatrix(object.matrixWorld);
        for (let j = 0; j < (ix ? ix.count : p.count); j++) {
          const i = ix ? ix.getX(j) : j;
          point.fromBufferAttribute(p, i).applyMatrix4(object.matrixWorld);
          normal.fromBufferAttribute(n, i).applyMatrix3(normalMatrix).normalize();
          bucket.positions.push(point.x, point.y, point.z);
          bucket.normals.push(normal.x, normal.y, normal.z);
          bucket.uvs.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
        }
      });
      for (const [material, b] of buckets) {
        const g = geo(new THREE2.BufferGeometry());
        g.setAttribute("position", new THREE2.Float32BufferAttribute(b.positions, 3));
        g.setAttribute("normal", new THREE2.Float32BufferAttribute(b.normals, 3));
        g.setAttribute("uv", new THREE2.Float32BufferAttribute(b.uvs, 2));
        g.computeBoundingBox();
        g.computeBoundingSphere();
        const baked = new THREE2.Mesh(g, material);
        baked.castShadow = !material.transparent;
        baked.receiveShadow = true;
        result.add(baked);
      }
      return result;
    }
    function palace(parent, x, z, scale, tiers = 2) {
      const g = palaceTemplates.get(tiers).clone(true);
      g.position.set(x, -39, z);
      g.scale.setScalar(scale);
      parent.add(g);
      return g;
    }
    function lotus(parent, x, z, scale = 1, flower = true) {
      const g = group(parent, x, -36, z, scale);
      const leaf = mesh(g, G.sphere, M.leaf, 0, 0, 0, 20, 1.4, 16);
      leaf.rotation.y = 0.4;
      for (let i = 0; i < 5; i++) {
        const a = i / 5 * Math.PI * 2;
        const vein = block(g, M.roofLight, Math.cos(a) * 8, 0.9, Math.sin(a) * 7, 12, 0.35, 0.6);
        vein.rotation.y = -a;
      }
      if (flower) {
        for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) {
          const a = (i + j * 0.5) / 6 * Math.PI * 2;
          const petal = mesh(g, G.petal, M.pink, Math.cos(a) * (6 - j * 2), 5 + j * 3, Math.sin(a) * (6 - j * 2), 3.4, 6 - j, 2.3);
          petal.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
        }
        mesh(g, G.sphere, M.gold, 0, 8, 0, 3, 1.8, 3);
      }
    }
    function bridge(parent, x, z, scale = 1) {
      const g = group(parent, x, -29, z, scale);
      g.rotation.y = Math.PI / 4;
      for (let i = -6; i <= 6; i++) {
        const y = (1 - Math.pow(i / 7, 2)) * 18;
        block(g, M.stone, i * 9, y, 0, 9, 7, 46);
        for (const s of [-1, 1]) {
          block(g, M.stone, i * 9, y + 15, s * 24, 3, 24, 3);
          block(g, M.stone, i * 9, y + 27, s * 24, 11, 3, 5, true);
        }
      }
    }
    function archGeometry(outer = 1, inner = 0.76, depth = 0.2) {
      const s = new THREE2.Shape();
      s.moveTo(-outer, 0);
      s.lineTo(-outer, 1.1);
      s.absarc(0, 1.1, outer, Math.PI, 0, true);
      s.lineTo(outer, 0);
      s.lineTo(inner, 0);
      s.lineTo(inner, 1.1);
      s.absarc(0, 1.1, inner, 0, Math.PI, false);
      s.lineTo(-inner, 0);
      s.closePath();
      return geo(new THREE2.ExtrudeGeometry(s, { depth, steps: 1, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.025, bevelThickness: 0.025, curveSegments: 18 }));
    }
    const archGeo = archGeometry();
    const domeGeo = geo(new THREE2.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2));
    const ribGeo = tube(Array.from({ length: 17 }, (_, i) => {
      const a = i / 16 * Math.PI / 2;
      return [Math.sin(a), Math.cos(a), 0];
    }), 0.017, 24);
    const domeRim = geo(new THREE2.TorusGeometry(1, 0.045, 8, 64));
    function observatory(parent, x, z, scale = 1) {
      const g = group(parent, x, -39, z, scale);
      for (let i = 0; i < 3; i++) mesh(g, G.cylinder, i === 2 ? M.bronze : M.darkStone, 0, 5 + i * 9, 0, 75 - i * 4, 9, 75 - i * 4);
      mesh(g, G.cylinder, M.darkStone, 0, 47, 0, 61, 42, 61);
      mesh(g, domeGeo, M.glass, 0, 70, 0, 66, 71, 66);
      for (let i = 0; i < 12; i++) {
        const rib = mesh(g, ribGeo, M.bronze, 0, 70, 0, 67, 72, 67);
        rib.rotation.y = i / 12 * Math.PI * 2;
        const a = i / 12 * Math.PI * 2;
        block(g, M.darkMetal, Math.cos(a) * 64, 45, Math.sin(a) * 64, 5, 43, 5, true);
      }
      for (const y of [27, 67]) {
        const r = mesh(g, domeRim, M.bronze, 0, y, 0, 67);
        r.rotation.x = Math.PI / 2;
      }
      mesh(g, G.sphere, M.lamp, 0, 91, 0, 19, 24, 19);
      glow(g, "#ffbb71", 0, 91, 0, 112, 0.22);
      for (const side of [-1, 1]) {
        const door = mesh(g, archGeo, M.bronze, side * 23, 24, -62, 17, 25, 19);
        block(g, M.lamp, side * 23, 49, -61, 21, 42, 1);
        block(g, M.darkMetal, side * 23, 48, -64, 2, 45, 3);
      }
      return g;
    }
    function arcade(parent, x, z, scale = 1) {
      const g = group(parent, x, -38, z, scale);
      g.rotation.y = Math.PI / 4;
      block(g, M.darkStone, 0, 3, 0, 139, 10, 210, true);
      block(g, M.darkStone, 0, 49, 94, 134, 92, 22, true);
      block(g, M.darkMetal, 0, 101, 94, 145, 12, 29, true);
      for (const depth of [-78, 0, 78]) {
        mesh(g, archGeo, M.darkStone, 0, 8, depth, 49, 60, 82);
        mesh(g, archGeo, M.bronze, 0, 11, depth - 1, 39, 55, 16);
        for (const side of [-1, 1]) {
          block(g, M.darkStone, side * 50, 41, depth, 26, 78, 24, true);
          block(g, M.darkStone, side * 50, 7, depth, 34, 13, 32, true);
          block(g, M.darkStone, side * 50, 80, depth, 32, 8, 30, true);
          block(g, M.bronze, side * 48, 61, depth - 6, 6, 43, 2);
        }
      }
      for (const side of [-1, 1]) {
        block(g, M.darkStone, side * 62, 39, 0, 19, 68, 204, true);
        block(g, M.darkMetal, side * 62, 77, 0, 27, 9, 216, true);
        block(g, M.bronze, side * 62, 82, 0, 28, 2, 219);
        for (const depth of [-47, 31]) {
          block(g, M.lamp, side * 72, 43, depth, 2, 29, 18);
          block(g, M.darkMetal, side * 74, 43, depth, 2, 32, 2);
          block(g, M.darkMetal, side * 74, 43, depth, 2, 2, 22);
        }
        for (let i = -3; i <= 3; i++) block(g, M.bronze, side * 58, 25, i * 29, 2.2, 26, 2.2);
        block(g, M.bronze, side * 58, 39, 0, 3, 3, 202, true);
      }
      for (const side of [-1, 1]) {
        block(g, M.lamp, side * 49, 46, -88, 7, 15, 5, true);
        glow(g, "#ffb771", side * 49, 46, -91, 61, 0.34);
      }
    }
    function foilGeometry() {
      const pos = [], uv = [], indices = [], rings = 22, sides = 64;
      for (let j = 0; j <= rings; j++) for (let i = 0; i <= sides; i++) {
        const r = j / rings, a = i / sides * Math.PI * 2;
        const edge = 1 + 0.11 * Math.sin(a * 5) + 0.07 * Math.sin(a * 9 + 0.6);
        const x = Math.cos(a) * r * edge, z = Math.sin(a) * r * edge;
        const h = 0.18 * Math.sin(3 * x + 2 * z) + 0.095 * Math.sin(9 * x - 6 * z) + 0.045 * Math.cos(17 * x + 11 * z) + 0.065 * r * r * Math.sin(a * 13);
        pos.push(x, h, z);
        uv.push((x + 1.25) / 2.5, (z + 1.25) / 2.5);
        if (i && j) {
          const a0 = j * (sides + 1) + i, b = a0 - sides - 1;
          indices.push(a0, b, a0 - 1, b, b - 1, a0 - 1);
        }
      }
      const g = new THREE2.BufferGeometry();
      g.setAttribute("position", new THREE2.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE2.Float32BufferAttribute(uv, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      return geo(g);
    }
    const foilGeo = foilGeometry();
    const dotMap = shapeTexture(512, (c, n) => {
      c.fillStyle = "#8c939e";
      c.fillRect(0, 0, n, n);
      for (let y = 4; y < n; y += 12) for (let x = 4; x < n; x += 12) {
        c.fillStyle = "#f8fdff";
        c.beginPath();
        c.arc(x, y, 1.5, 0, Math.PI * 2);
        c.fill();
      }
    });
    M.chrome.roughnessMap = dotMap;
    const filmMap = shapeTexture(256, (c, n) => {
      const data = c.createImageData(n, n);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const u = x / n, v = y / n, i = (y * n + x) * 4;
        const thickness = Math.round(255 * (0.5 + 0.42 * Math.sin(u * 5.7 - v * 7.3 + 0.75 * Math.sin(v * 9))));
        data.data.set([thickness, thickness, thickness, 255], i);
      }
      c.putImageData(data, 0, 0);
    });
    filmMap.colorSpace = THREE2.NoColorSpace;
    M.chrome.iridescenceThicknessMap = filmMap;
    const foilRimGeo = geo(new THREE2.TorusGeometry(1, 0.012, 6, 64));
    function digitalSculpture(parent, x, z, seed) {
      const g = group(parent, x, 96 + Math.sin(seed) * 12, z, 1);
      g.rotation.set(-0.4, -0.3 + Math.sin(seed) * 0.16, 0.17);
      const foil = mesh(g, foilGeo, M.chrome, 0, 0, 0, 127, 127, 127);
      foil.userData.noBatch = true;
      g.userData.floatY = g.position.y;
      g.userData.phase = seed;
      moving.add(g);
      const rim = mesh(parent, foilRimGeo, M.darkMetal, x, 93, z, 149, 149, 149);
      rim.rotation.set(-0.4, -0.3, 0.17);
      for (let i = 0; i < 13; i++) {
        const a = i * 0.37 + seed;
        const cube = block(parent, i % 3 ? M.white : M.cyan, x + Math.cos(a) * 142, 85 + Math.sin(a) * 74, z + Math.sin(a) * 77, 8 + i % 3 * 3, 8 + i % 3 * 3, 8 + i % 3 * 3, true);
        cube.rotation.set(a * 0.3, a, 0.12);
      }
      glow(parent, "#a6e7ff", x, 105, z, 245, 0.15);
    }
    function pixelSail(parent, x, z, seed) {
      const g = group(parent, x, -14, z);
      g.rotation.set(0, Math.PI / 4, 0.12);
      for (let row = 0; row < 13; row++) for (let col = 0; col < 8; col++) {
        const wave = Math.sin(row * 0.45 + col * 0.3 + seed);
        if (rnd(row + seed, col) > 0.38 + 0.3 * wave) {
          const size = 4 + row / 13 * 6;
          block(g, (row + col) % 3 ? M.white : M.cyan, (col - 3.5) * 13, row * 13, Math.sin(row * 0.3 + col * 0.35) * 10, size, size, 2, true);
        }
      }
    }
    function populate(chunk, theme, index, place) {
      if (theme === "meadow") {
        for (const side of [-1, 1]) {
          const [x, z] = place(side * 202, side === 1 ? 50 : -10);
          crystalCluster(chunk, x, z, 1.05, rnd(index, side) * 9);
          const [fx, fz] = place(side * 460, 560);
          const mountain = mesh(chunk, terrainBlue, terrainMat, fx, -43, fz, 350, 440 + rnd(index, side) * 170, 390);
          mountain.rotation.y = side * 0.8 + index * 0.4;
          if ((index + side) % 3 === 0) {
            const [cx, cz] = place(side * 206, 270);
            crystalLandmark(chunk, cx, cz, 0.82);
          }
        }
        if (index === 0) {
          const [x, z] = place(-125, 265);
          crystalLandmark(chunk, x, z, 0.8);
        }
      } else if (theme === "road") {
        for (const side of [-1, 1]) {
          const [x, z] = place(side * 370, 300);
          glacier(chunk, x, z, 1.05 + rnd(index, side) * 0.35, index + side);
          const [fx, fz] = place(side * 610, 850);
          const mountain = mesh(chunk, terrainSnow, terrainMat, fx, -45, fz, 510, 430 + rnd(index, side) * 170, 470);
          mountain.rotation.y = index * 0.53;
          for (let i = 0; i < 4; i++) {
            const [ix, iz] = place(side * (160 + i * 39), i * 81 - 150);
            const shard = mesh(chunk, iceShelfGeo, i % 2 ? M.whiteIce : M.ice, ix, -37, iz, 13 + i * 4, 9, 10 + i * 5);
            shard.rotation.y = i * 0.91;
            mesh(chunk, snowShelfGeo, M.snow, ix, -35, iz, 12 + i * 4, 6, 9 + i * 5).rotation.y = i * 0.91;
          }
        }
      } else if (theme === "candy") {
        for (const side of [-1, 1]) {
          const [x, z] = place(side * 220, side * 80);
          palace(chunk, x, z, 0.9, index % 3 === 0 ? 3 : 2);
          if (index % 3 === 1 && side === 1) {
            const [fx, fz] = place(side * 480, 470);
            palace(chunk, fx, fz, 1.15, 3);
          }
          for (let i = 0; i < 3; i++) {
            const [lx, lz] = place(side * (132 + i * 28), i * 64 - 100);
            lotus(chunk, lx, lz, 0.8 + i * 0.16, i % 2 === 0);
          }
        }
        if (index % 2 === 0) {
          const [x, z] = place(-225, 260);
          bridge(chunk, x, z, 1);
        }
      } else if (theme === "city") {
        for (const side2 of [-1, 1]) {
          const [x, z] = place(side2 * 215, side2 * 45);
          arcade(chunk, x, z, 0.87);
        }
        const side = index % 2 === 0 ? -1 : 1;
        const [dx, dz] = place(side * 115, 240);
        observatory(chunk, dx, dz, 1.05);
        if (index % 3 === 0) {
          const [fx, fz] = place(-side * 285, 650);
          observatory(chunk, fx, fz, 1.35);
        }
      } else {
        const side = index % 2 ? 1 : -1, [x, z] = place(side * 140, 200);
        digitalSculpture(chunk, x, z, index);
        const [px, pz] = place(-side * 210, 30);
        pixelSail(chunk, px, pz, index);
      }
    }
    function update(time) {
      for (const g of moving) {
        if (!g.parent?.parent) {
          moving.delete(g);
          continue;
        }
        g.position.y = g.userData.floatY + Math.sin(time * 0.34 + g.userData.phase) * 5;
        g.rotation.z = 0.17 + Math.sin(time * 0.18 + g.userData.phase) * 0.065;
      }
    }
    function dispose() {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
      moving.clear();
    }
    for (const tiers of [2, 3]) {
      const holder = new THREE2.Group();
      palaceTemplates.set(tiers, bakeGroup(buildPalace(holder, 0, 0, 1, tiers)));
    }
    return { populate, update, dispose, addIceShelf };
  }
  var init_world_scenery = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/world-scenery.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/egg-impact.js
  function prepareEggImpact(THREE2, food, kind, cache) {
    const moving = [];
    food.traverse((mesh) => {
      if (!mesh.isMesh) return;
      const toast = kind === "toast", yolk = /^(jammy-cross-section|soft-set-yolk)$/.test(mesh.name);
      const white = /^(crisp-edged-white|soft-boiled-white)$/.test(mesh.name);
      if (!toast && !yolk && !white) return;
      const source = mesh.geometry;
      let g = cache.get(source);
      if (!g) {
        g = new THREE2.BufferGeometry();
        g.setIndex(source.index);
        for (const [key, attribute] of Object.entries(source.attributes)) g.setAttribute(key, attribute);
        for (const group of source.groups) g.addGroup(group.start, group.count, group.materialIndex);
        g.setDrawRange(source.drawRange.start, source.drawRange.count);
        cache.set(source, g);
        g.computeBoundingBox();
        const b = g.boundingBox, centre = b.getCenter(new THREE2.Vector3()), size = b.getSize(new THREE2.Vector3());
        const pos = g.attributes.position;
        const targets = Array.from({ length: 4 }, () => new Float32Array(pos.count * 3));
        for (let i = 0; i < pos.count; i++) {
          const dx = pos.getX(i) - centre.x, dz = pos.getZ(i) - centre.z;
          const r = Math.hypot(2 * dx / size.x, 2 * dz / size.z);
          const h = (pos.getY(i) - b.min.y) / size.y;
          const smooth = THREE2.MathUtils.smoothstep;
          const crown = (toast ? 1 - smooth(r, 0.19, 0.64) : Number(yolk)) * smooth(h, 0.04, 0.97);
          const edge = (toast || white ? smooth(r, 0.42, 0.8) : 0) * smooth(h, 0.25, 0.82);
          const angle = Math.atan2(dz, dx);
          const wave = edge * (0.82 + 0.18 * Math.cos(3 * angle));
          const j = i * 3;
          targets[0][j] = dx * crown * 0.08;
          targets[0][j + 2] = dz * crown * 0.08;
          targets[0][j + 1] = -size.y * crown * (toast ? 0.15 : 0.53);
          const compression = toast ? 0.045 * smooth(h, 0, 0.8) : 0;
          const rimDepth = wave * (toast ? 0.1 : 0.42);
          targets[1][j] = dx * (compression + wave * 0.026);
          targets[1][j + 2] = dz * (compression + wave * 0.026);
          targets[1][j + 1] = -size.y * (compression + rimDepth);
          targets[2][j + 1] = -size.y * rimDepth * 0.85 * Math.cos(angle);
          targets[3][j + 1] = -size.y * rimDepth * 0.85 * Math.sin(angle);
        }
        g.morphTargetsRelative = true;
        g.morphAttributes.position = targets.map((data) => new THREE2.BufferAttribute(data, 3));
      }
      mesh.geometry = g;
      mesh.updateMorphTargets();
      moving.push(mesh);
    });
    return moving;
  }
  var init_egg_impact = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/egg-impact.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/egg-landings.js
  async function createEggLandings(THREE2) {
    const segments = 96, tau = 2 * Math.PI;
    const geometries = [], materials = [], textures = [];
    const finish = (roughness, coat = 0) => {
      const mat = new THREE2.MeshPhysicalMaterial({ vertexColors: true, roughness, metalness: 0, clearcoat: coat, clearcoatRoughness: 0.24 });
      materials.push(mat);
      return mat;
    };
    const flesh = finish(0.48, 0.09), cookedWhite = finish(0.55, 0.12), softYolk = finish(0.36, 0.22), jammyYolk = finish(0.45, 0.13), stoneware = finish(0.51, 0.07);
    const loader = new THREE2.TextureLoader();
    const V22_DIR = "./materials/breakfast-retouch-v22/";
    const KIT_DIR = "./materials/kitchen/";
    const loadLayered = async (fallbackFile, v22File) => {
      try {
        return await loader.loadAsync(host.resource(V22_DIR + v22File));
      } catch (err) {
        return await loader.loadAsync(host.resource(KIT_DIR + fallbackFile));
      }
    };
    const [colour, finishData] = await Promise.allSettled([
      loadLayered("egg-servings.webp", "egg-servings-v22.png"),
      loadLayered("egg-finishes.webp", "egg-finishes-v22-rg.png")
    ]);
    if (colour.status === "fulfilled") {
      colour.value.colorSpace = THREE2.SRGBColorSpace;
      textures.push(colour.value);
    }
    if (finishData.status === "fulfilled") {
      finishData.value.colorSpace = THREE2.NoColorSpace;
      textures.push(finishData.value);
    }
    const tiles = /* @__PURE__ */ new Map([[cookedWhite, [0, 1]], [jammyYolk, [1, 1]], [flesh, [0, 0]], [softYolk, [1, 0]]]);
    const guarded = (t) => Math.max(0, Math.min(1, t)) * (248 / 256) + 4 / 256;
    for (const material of tiles.keys()) {
      if (colour.status === "fulfilled") material.map = colour.value;
      if (finishData.status === "fulfilled") {
        material.roughnessMap = material.bumpMap = finishData.value;
        material.bumpScale = material === cookedWhite ? 0.19 : 0.065;
      }
    }
    function surface(parent, name, profile, material, form) {
      const pos = [], colors = [], uv = [], idx = [];
      const tile = tiles.get(material);
      const diameter = 2.05 * Math.max(...profile.map((row) => row[0]));
      for (const [r, y, color] of profile) {
        const albedo = new THREE2.Color(color);
        for (let j = 0; j < segments; j++) {
          const a = tau * j / segments;
          const { radius, height, shade = 1 } = form(a, r, y);
          const x = Math.cos(a) * radius, z = Math.sin(a) * radius;
          pos.push(x, height, z);
          const u = 0.5 + x / diameter, v = 0.5 + z / diameter;
          if (tile) {
            uv.push((tile[0] + guarded(u)) * 0.5, (tile[1] + guarded(v)) * 0.5);
          } else uv.push(u, v);
          colors.push(albedo.r * shade, albedo.g * shade, albedo.b * shade);
        }
      }
      for (let i = 0; i < profile.length - 1; i++) for (let j = 0; j < segments; j++) {
        const a = i * segments + j, b = i * segments + (j + 1) % segments;
        idx.push(a, a + segments, b, b, a + segments, b + segments);
      }
      const g = new THREE2.BufferGeometry();
      g.setAttribute("position", new THREE2.Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE2.Float32BufferAttribute(colors, 3));
      g.setAttribute("uv", new THREE2.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      geometries.push(g);
      const obj = new THREE2.Mesh(g, material);
      obj.name = name;
      obj.castShadow = obj.receiveShadow = true;
      parent.add(obj);
      return obj;
    }
    const circular = (a, r, h) => ({ radius: r, height: h });
    function halfEgg() {
      const root = new THREE2.Group();
      const eggShape = (a, r, h) => ({ radius: r * (1 + 0.018 * Math.cos(a + 0.6) + 0.012 * Math.sin(3 * a)), height: h });
      surface(root, "soft-boiled-white", [
        [0, 0, "#e8d8bd"],
        [0.28, 0, "#efe0c8"],
        [0.47, 0.052, "#f2e1c8"],
        [0.67, 0.19, "#f6e9d5"],
        [0.86, 0.39, "#ffefda"],
        [0.96, 0.59, "#fff2df"],
        [0.99, 0.765, "#fff5e7"],
        [0.982, 0.803, "#fff6e8"],
        [0.946, 0.822, "#fff8ee"],
        [0.69, 0.824, "#fff8ed"],
        [0.46, 0.82, "#fff6e5"],
        [0, 0.813, "#fff4df"]
      ], flesh, eggShape);
      const yolk = surface(root, "jammy-cross-section", [
        [0, 0.798, "#e8a63d"],
        [0.44, 0.805, "#eba839"],
        [0.555, 0.823, "#efa93a"],
        [0.557, 0.847, "#f1a634"],
        [0.528, 0.887, "#f7bb59"],
        [0.416, 0.946, "#ffab37"],
        [0.24, 0.985, "#ffa330"],
        [0, 1, "#ffa339"]
      ], jammyYolk, (a, r, h) => ({
        radius: r * (1 + 0.024 * Math.sin(4 * a) + 0.027 * Math.cos(3 * a)),
        height: h,
        shade: 1 + 0.035 * r * Math.sin(a * 5 + 0.6)
      }));
      yolk.position.x = -0.014;
      yolk.position.z = 0.012;
      return root;
    }
    function sunnyEgg() {
      const root = new THREE2.Group();
      surface(root, "cream-baking-dish", [
        [0, 0, "#bb9567"],
        [0.7, 0, "#b58e62"],
        [0.735, 0.047, "#b39473"],
        [0.745, 0.1, "#e2cdae"],
        [0.79, 0.15, "#b46e43"],
        [0.97, 0.45, "#cd8c61"],
        [1, 0.53, "#f1dfb7"],
        [1, 0.575, "#fcf0d5"],
        [0.96, 0.59, "#f7ead0"],
        [0.9, 0.557, "#d3b994"],
        [0, 0.554, "#f5e6ce"]
      ], stoneware, circular);
      surface(root, "crisp-edged-white", [
        [0, 0.55, "#e4b271"],
        [0.8, 0.55, "#c18a45"],
        [0.913, 0.577, "#cf8740"],
        [0.924, 0.61, "#efc798"],
        [0.886, 0.648, "#f6dcb2"],
        [0.836, 0.654, "#fff2dd"],
        [0.75, 0.643, "#faf0d9"],
        [0.59, 0.649, "#fff2da"],
        [0.44, 0.656, "#fff0d3"],
        [0, 0.653, "#fff1d5"]
      ], cookedWhite, (a, r, h) => {
        const edge = Math.max(0, r - 0.56), ripple = Math.sin(5 * a + 0.4) + 0.52 * Math.cos(9 * a) + 0.3 * Math.sin(17 * a);
        return { radius: r * (1 + edge * 0.11 * ripple), height: h + edge * 0.065 * ripple, shade: 1 + edge * 0.05 * Math.sin(13 * a) };
      });
      const yolk = surface(root, "soft-set-yolk", [
        [0, 0.645, "#d59328"],
        [0.43, 0.646, "#df9024"],
        [0.469, 0.655, "#eca029"],
        [0.478, 0.71, "#f3a52c"],
        [0.452, 0.798, "#f5ad32"],
        [0.39, 0.892, "#f9b63b"],
        [0.283, 0.958, "#fbbd45"],
        [0.147, 0.992, "#fbbd44"],
        [0, 1, "#faba40"]
      ], softYolk, (a, r, h) => ({ radius: r * (1 + 0.023 * Math.cos(2 * a + 0.55)), height: h }));
      yolk.position.x = 0.02;
      yolk.position.z = -0.01;
      return root;
    }
    const prototypes = { half: halfEgg(), sunny: sunnyEgg() };
    return {
      create(kind, radius, height) {
        const root = new THREE2.Group(), egg = prototypes[kind].clone(true);
        egg.scale.set(radius, height, radius);
        egg.position.y = -height;
        root.add(egg);
        root.name = "single-egg-landing";
        root.userData.footplane = 0;
        return root;
      },
      dispose() {
        for (const g of geometries) g.dispose();
        for (const m of materials) m.dispose();
        for (const t of textures) t.dispose();
      }
    };
  }
  var init_egg_landings = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/egg-landings.js"() {
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/toast-asset.js
  var toast_asset_exports = {};
  __export(toast_asset_exports, {
    FOOD_MATERIAL_ROUND: () => FOOD_MATERIAL_ROUND,
    FOOD_VISUAL_CONFIG: () => FOOD_VISUAL_CONFIG,
    TOAST_ASSET_URL: () => TOAST_ASSET_URL,
    createToastLanding: () => createToastLanding,
    disposeToastAsset: () => disposeToastAsset,
    foodModelUrl: () => foodModelUrl,
    loadToastAsset: () => loadToastAsset
  });
  function foodModelUrl(asset) {
    if (asset === "toast" && EGG_TABLE && !requestedMaterialRound)
      return host.resource("./models/user-toast-breakfast.glb");
    const suffix = { round1: "", round2: "-calibrated", round3: "-detailed", round4: "-baked" }[FOOD_MATERIAL_ROUND];
    return host.resource(`./models/user-${asset}${suffix}.glb`);
  }
  function loadToastAsset() {
    if (!pending) pending = createModelLoader().loadAsync(TOAST_ASSET_URL).then((gltf) => {
      const template = gltf.scene;
      template.traverse((node) => {
        if (node.isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });
      return template;
    }).catch((error) => {
      pending = void 0;
      throw error;
    });
    return pending;
  }
  function createToastLanding(template, overrides = {}) {
    const config = { ...FOOD_VISUAL_CONFIG, ...overrides };
    const asset = template.clone(true), root = new THREE.Group();
    const bounds = new THREE.Box3().setFromObject(asset), size = bounds.getSize(new THREE.Vector3()), center = bounds.getCenter(new THREE.Vector3());
    const scale = config.toastWidth / Math.max(size.x, size.z);
    asset.scale.multiplyScalar(scale);
    asset.position.set(-center.x * scale, -bounds.max.y * scale, -center.z * scale);
    root.add(asset);
    root.name = "user-toast-landing";
    root.userData = { visualOnly: true, footplane: 0, assetScale: scale, assetUrl: TOAST_ASSET_URL, sourceBounds: { min: bounds.min.toArray(), max: bounds.max.toArray() } };
    return root;
  }
  function disposeToastAsset(template) {
    const geometries = /* @__PURE__ */ new Set(), materials = /* @__PURE__ */ new Set(), textures = /* @__PURE__ */ new Set();
    template?.traverse((node) => {
      if (!node.isMesh) return;
      geometries.add(node.geometry);
      [].concat(node.material).forEach((material) => {
        materials.add(material);
        Object.values(material).forEach((value) => {
          if (value?.isTexture) textures.add(value);
        });
      });
    });
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
    pending = void 0;
  }
  var foodQuery, requestedMaterialRound, FOOD_MATERIAL_ROUND, TOAST_ASSET_URL, pending;
  var init_toast_asset = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/toast-asset.js"() {
      init_model_loader();
      init_food_visual_config();
      foodQuery = new URLSearchParams("");
      requestedMaterialRound = foodQuery.get("foodMaterial");
      FOOD_MATERIAL_ROUND = ["round1", "round2", "round3", "round4"].includes(requestedMaterialRound) ? requestedMaterialRound : foodQuery.get("foodRender") === "legacy" ? "round1" : WINDOW_LIGHT ? "round4" : "round3";
      TOAST_ASSET_URL = foodModelUrl("toast");
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/world-platforms.js
  var world_platforms_exports = {};
  __export(world_platforms_exports, {
    createPlatformKit: () => createPlatformKit
  });
  function createPlatformKit(THREE2, scene, antarctic, archive, kitchen, voxel, laboratory) {
    const impactGeometry = /* @__PURE__ */ new Map();
    const roots = /* @__PURE__ */ new Map(), prototypes = /* @__PURE__ */ new Map(), geometries = /* @__PURE__ */ new Map(), materials = /* @__PURE__ */ new Map(), textures = [];
    let activeWorld;
    const legacyToast = true, toastStatus = "archived";
    const worldSurfaceTexName = {
      candy: "tex-candy-dunhuang.webp",
      city: "tex-city-archive.webp",
      sky: "tex-sky-diy.webp"
    };
    const topDeckMaterials = /* @__PURE__ */ new Map();
    const topSquareGeo = new THREE2.PlaneGeometry(86, 86);
    topSquareGeo.rotateX(-Math.PI / 2);
    const topCircleGeo = new THREE2.CircleGeometry(45, 28);
    topCircleGeo.rotateX(-Math.PI / 2);
    const sporeGeo = new THREE2.SphereGeometry(2.6, 8, 8);
    const sporeMat = new THREE2.MeshStandardMaterial({ color: "#ff5c72", emissive: "#e62c4a", emissiveIntensity: 0.9, roughness: 0.3 });
    materials.set("spore-orb", sporeMat);
    const finishAssets = {
      waveMat: new THREE2.MeshPhysicalMaterial({ color: "#2cc6e8", roughness: 0.14, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12, transparent: true, opacity: 0.88 }),
      foamMat: new THREE2.MeshStandardMaterial({ color: "#ecffff", emissive: "#b5f8ff", emissiveIntensity: 0.25, roughness: 0.38 }),
      goldMat: new THREE2.MeshStandardMaterial({ color: "#f3c55c", emissive: "#8a5a12", emissiveIntensity: 0.28, roughness: 0.28, metalness: 0.62 }),
      jadeMat: new THREE2.MeshStandardMaterial({ color: "#3bf0c5", emissive: "#22cfa6", emissiveIntensity: 0.72, roughness: 0.28 }),
      steelMat: new THREE2.MeshStandardMaterial({ color: "#687782", roughness: 0.36, metalness: 0.68 }),
      whiteMat: new THREE2.MeshStandardMaterial({ color: "#eff4f8", roughness: 0.28, metalness: 0.22 }),
      cyanMat: new THREE2.MeshBasicMaterial({ color: "#66f2ff" })
    };
    Object.entries(finishAssets).forEach(([k, m]) => materials.set("finish:" + k, m));
    const waveArchGeo = (() => {
      const s = new THREE2.Shape();
      s.moveTo(-4, 0);
      s.quadraticCurveTo(-8, 42, 16, 62);
      s.quadraticCurveTo(34, 72, 42, 54);
      s.quadraticCurveTo(30, 56, 20, 44);
      s.quadraticCurveTo(6, 28, 12, 0);
      s.closePath();
      const g = new THREE2.ExtrudeGeometry(s, { depth: 66, bevelEnabled: true, bevelThickness: 3, bevelSize: 2.5, curveSegments: 14 });
      g.center();
      return g;
    })();
    geometries.set("finish-wave-arch", waveArchGeo);
    const waveCrestTubeGeo = new THREE2.TubeGeometry(
      new THREE2.CatmullRomCurve3([[-34, 56, -8], [-16, 63, -2], [0, 65, 0], [16, 63, -2], [34, 56, -8]].map((v) => new THREE2.Vector3(...v))),
      18,
      4.2,
      8,
      false
    );
    geometries.set("finish-wave-foam", waveCrestTubeGeo);
    const lotusPetalGeo = new THREE2.ConeGeometry(7.5, 22, 6);
    const gateArchGeo = new THREE2.TorusGeometry(38, 3.8, 8, 28, Math.PI * 1.18);
    const gateInnerGeo = new THREE2.TorusGeometry(32.5, 1.3, 6, 24, Math.PI * 1.18);
    const pylonGeo = new THREE2.CylinderGeometry(2.2, 3.4, 28, 8);
    geometries.set("finish-lotus", lotusPetalGeo);
    geometries.set("finish-gate", gateArchGeo);
    geometries.set("finish-gate-inner", gateInnerGeo);
    geometries.set("finish-pylon", pylonGeo);
    function attachFinishLandmark(root, world) {
      const g = new THREE2.Group();
      g.rotation.y = Math.PI / 4;
      if (world === "road") {
        // Level 1 (何香蓓Betty): sculpted curling ocean wave "一朵浪" behind the pad
        const arch = new THREE2.Mesh(waveArchGeo, finishAssets.waveMat);
        arch.position.set(0, 32, 30);
        arch.rotation.y = Math.PI / 2;
        const crest = new THREE2.Mesh(waveCrestTubeGeo, finishAssets.foamMat);
        crest.position.set(0, 0, 26);
        g.add(arch, crest);
        for (let i = 0; i < 5; i++) {
          const drop = new THREE2.Mesh(sporeGeo, finishAssets.foamMat);
          drop.scale.setScalar(0.8 + (i % 2) * 0.45);
          drop.position.set((i - 2) * 15, 62 + (i % 2) * 8, 18 - Math.abs(i - 2) * 3);
          g.add(drop);
        }
      } else if (world === "candy") {
        // Level 2 (安sir): Dunhuang golden relay lotus dais + twin turquoise-gold pillars
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const petal = new THREE2.Mesh(lotusPetalGeo, finishAssets.goldMat);
          petal.position.set(Math.cos(a) * 44, 7, Math.sin(a) * 44);
          petal.rotation.set(Math.sin(a) * 0.65, -a, -Math.cos(a) * 0.65);
          g.add(petal);
        }
        for (const sx of [-28, 28]) {
          const pillar = new THREE2.Mesh(pylonGeo, finishAssets.goldMat);
          pillar.position.set(sx, 14, 34);
          const gem = new THREE2.Mesh(sporeGeo, finishAssets.jadeMat);
          gem.scale.setScalar(1.4);
          gem.position.set(sx, 31, 34);
          g.add(pillar, gem);
        }
      } else if (world === "city") {
        // Level 3 (白袋子): File Zero miniaturized broken containment ring portal
        const arch = new THREE2.Mesh(gateArchGeo, finishAssets.steelMat);
        arch.position.set(0, 22, 32);
        arch.rotation.z = -Math.PI * 0.09;
        const inner = new THREE2.Mesh(gateInnerGeo, finishAssets.jadeMat);
        inner.position.set(0, 22, 32);
        inner.rotation.z = -Math.PI * 0.09;
        g.add(arch, inner);
        for (const sx of [-35, 35]) {
          const clasp = new THREE2.Mesh(pylonGeo, finishAssets.goldMat);
          clasp.scale.set(1.2, 0.45, 1.2);
          clasp.position.set(sx, 8, 32);
          g.add(clasp);
        }
      } else if (world === "sky") {
        // Level 4 (神奇阿宇): Hoverboard 2.0 docked on rear rim + 4 launch pylons
        for (const [px, pz] of [[-36, 36], [36, 36], [-36, -36], [36, -36]]) {
          const pylon = new THREE2.Mesh(pylonGeo, finishAssets.steelMat);
          pylon.position.set(px, 14, pz);
          const cap = new THREE2.Mesh(sporeGeo, finishAssets.cyanMat);
          cap.scale.setScalar(1.25);
          cap.position.set(px, 29, pz);
          g.add(pylon, cap);
        }
        const rail = new THREE2.Mesh(new THREE2.BoxGeometry(44, 3, 18), finishAssets.whiteMat);
        rail.position.set(0, 4, 34);
        const core = new THREE2.Mesh(new THREE2.BoxGeometry(26, 4.5, 12), finishAssets.steelMat);
        core.position.set(0, 5.5, 34);
        const strip = new THREE2.Mesh(new THREE2.BoxGeometry(38, 1.5, 2), finishAssets.cyanMat);
        strip.position.set(0, 6, 25);
        g.add(rail, core, strip);
      }
      root.add(g);
    }
    function getTopDeckMaterial(world) {
      if (topDeckMaterials.has(world)) return topDeckMaterials.get(world);
      const texName = worldSurfaceTexName[world];
      if (!texName) return null;
      const map = host.bakedTexture(THREE2, texName);
      map.colorSpace = THREE2.SRGBColorSpace;
      map.wrapS = map.wrapT = THREE2.ClampToEdgeWrapping;
      textures.push(map);
      const mat2 = new THREE2.MeshStandardMaterial({
        map,
        roughness: world === "road" ? 0.34 : 0.52,
        metalness: world === "sky" ? 0.16 : 0.05,
        transparent: true,
        opacity: 0.86,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
      });
      topDeckMaterials.set(world, mat2);
      materials.set("top-cap:" + world, mat2);
      return mat2;
    }
    const visualShape = (world, p) => world === "sky" && p.id === 0 ? "circle" : p.shape;
    const visualKey = (world, p, finish = false) => {
      const variant = world === "road" ? p.iceType || "thick" : world === "candy" ? p.id % 3 : world === "sky" ? p.id % 2 : 0;
      return world + ":" + visualShape(world, p) + ":" + variant + (finish ? ":finish" : "");
    };
    const rand = (x, y = 0) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };
    const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
    const G = (key, create) => {
      if (!geometries.has(key)) geometries.set(key, create());
      return geometries.get(key);
    };
    function material(key, options) {
      if (!materials.has(key)) materials.set(key, new THREE2.MeshPhysicalMaterial(options));
      return materials.get(key);
    }
    function texture(name) {
      const t = host.bakedTexture(THREE2, "platform-" + name + "-0.png");
      t.colorSpace = THREE2.SRGBColorSpace;
      t.anisotropy = 4;
      t.wrapS = t.wrapT = THREE2.RepeatWrapping;
      textures.push(t);
      return t;
    }
    const maps = new Proxy({}, { get(_target, name) {
      if (typeof name !== "string") return void 0;
      if (!Object.hasOwn(mapCache, name)) mapCache[name] = texture(name);
      return mapCache[name];
    } });
    const mapCache = /* @__PURE__ */ Object.create(null);
    const materialDefinitions = {
      crystal: () => material("crystal", { color: "#8cd7f4", map: maps.frost, roughness: 0.18, metalness: 0.12, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.35 }),
      crystalSide: () => material("crystalSide", { color: "#268fbc", roughness: 0.19, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.4 }),
      crystalEdge: () => material("crystalEdge", { color: "#c9f9ff", emissive: "#48b9dc", emissiveIntensity: 0.32, roughness: 0.17, metalness: 0.12 }),
      snow: () => material("snow", { color: "#fbffff", map: maps.snow, bumpMap: maps.snow, bumpScale: 0.13, roughness: 0.91, metalness: 0 }),
      ice: () => material("ice", { color: "#54b5d5", roughness: 0.22, metalness: 0.12, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.6 }),
      icePale: () => material("icePale", { color: "#b5e5ee", roughness: 0.31, clearcoat: 0.7, envMapIntensity: 1.2 }),
      grass: () => material("grass", { map: maps.grass, roughness: 0.86 }),
      earth: () => material("earth", { map: maps.earth, roughness: 0.94 }),
      stone: () => material("stone", { map: maps.stone, roughness: 0.65, clearcoat: 0.1 }),
      wood: () => material("wood", { map: maps.wood, bumpMap: maps.wood, bumpScale: 0.11, roughness: 0.47, clearcoat: 0.24 }),
      brass: () => material("brass", { color: "#b69752", metalness: 0.78, roughness: 0.28, envMapIntensity: 1.3 }),
      iron: () => material("iron", { color: "#24333a", metalness: 0.72, roughness: 0.4 }),
      wet: () => material("wet", { map: maps.wet, bumpMap: maps.wet, bumpScale: 0.2, roughness: 0.24, metalness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.1 }),
      metal: () => material("metal", { color: "#bdcedb", metalness: 0.85, roughness: 0.24, clearcoat: 0.55, envMapIntensity: 1.4 }),
      darkMetal: () => material("darkMetal", { color: "#263b51", metalness: 0.74, roughness: 0.28, envMapIntensity: 1.3 }),
      carbon: () => material("carbon", { map: maps.carbon, roughness: 0.4, metalness: 0.25, clearcoat: 0.6 }),
      blue: () => material("blue", { color: "#1aa9e2", metalness: 0.48, roughness: 0.22, clearcoat: 0.85 }),
      glow: () => material("glow", { color: "#b7f8ff", emissive: "#53d8ff", emissiveIntensity: 1.1, roughness: 0.2 }),
      amber: () => material("amber", { color: "#f4ce85", emissive: "#ffbe58", emissiveIntensity: 0.75, roughness: 0.32 }),
      leaf: () => material("leaf", { color: "#4f9877", roughness: 0.48, clearcoat: 0.32 }),
      vein: () => material("vein", { color: "#9ac49a", roughness: 0.67 }),
      petal: () => material("petal", { color: "#f3acc5", roughness: 0.42, clearcoat: 0.25 }),
      petalLight: () => material("petalLight", { color: "#ffe3ec", roughness: 0.48 })
    };
    const mat = new Proxy({}, { get(_target, name) {
      return materialDefinitions[name]?.();
    } });
    function roundedShape(w, d, r = 5) {
      const s = new THREE2.Shape(), x = -w / 2, z = -d / 2;
      s.moveTo(x + r, z);
      s.lineTo(x + w - r, z);
      s.quadraticCurveTo(x + w, z, x + w, z + r);
      s.lineTo(x + w, z + d - r);
      s.quadraticCurveTo(x + w, z + d, x + w - r, z + d);
      s.lineTo(x + r, z + d);
      s.quadraticCurveTo(x, z + d, x, z + d - r);
      s.lineTo(x, z + r);
      s.quadraticCurveTo(x, z, x + r, z);
      return s;
    }
    function outline(shape, radius = 50, variant = 0) {
      if (shape !== "circle") return roundedShape(radius * 2, radius * 2, 5 + variant * 1.2);
      const s = new THREE2.Shape();
      s.absarc(0, 0, radius, 0, Math.PI * 2, false);
      return s;
    }
    function slab(key, shape, depth, bevel = 2) {
      return G(key, () => {
        const geo = new THREE2.ExtrudeGeometry(shape, { depth: Math.max(0.2, depth - bevel * 2), steps: 1, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 6 });
        geo.rotateX(-Math.PI / 2);
        geo.translate(0, -depth + bevel, 0);
        const uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 100 + 0.5, uv.getY(i) / 100 + 0.5);
        return geo;
      });
    }
    const sphere = G("smallSphere", () => new THREE2.SphereGeometry(1, 12, 8));
    const cylinder = G("cylinder", () => new THREE2.CylinderGeometry(1, 1, 1, 24));
    const fineCylinder = G("fineCylinder", () => new THREE2.CylinderGeometry(1, 1, 1, 7));
    const torus = G("torus", () => new THREE2.TorusGeometry(1, 0.1, 6, 28));
    const box = G("box", () => new THREE2.BoxGeometry(1, 1, 1));
    function mesh(parent, geometry, material2, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
      const m = new THREE2.Mesh(geometry, material2);
      m.position.set(x, y, z);
      m.scale.set(sx, sy, sz);
      m.receiveShadow = true;
      m.castShadow = true;
      parent.add(m);
      return m;
    }
    function plate(parent, key, shape, depth, bevel, material2, y = 0) {
      return mesh(parent, slab(key, shape, depth, bevel), material2, 0, y, 0);
    }
    function beam(parent, a, b, r, material2) {
      const delta = new THREE2.Vector3(...b).sub(new THREE2.Vector3(...a)), m = mesh(parent, fineCylinder, material2, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, delta.length(), r);
      m.quaternion.setFromUnitVectors(new THREE2.Vector3(0, 1, 0), delta.normalize());
      return m;
    }
    function rim(parent, shape, y, material2, width = 1) {
      const pts = shape.getPoints(32).map((p) => new THREE2.Vector3(p.x, y, -p.y));
      const curve = new THREE2.CatmullRomCurve3(pts, true, "centripetal");
      const geo = G("rim:" + shape.uuid + ":" + width, () => new THREE2.TubeGeometry(curve, 96, width, 4, true));
      mesh(parent, geo, material2);
    }
    function insetRing(parent, r, y, material2, tube = 0.7) {
      const m = mesh(parent, torus, material2, 0, y, 0, r, r, r);
      m.rotation.x = -Math.PI / 2;
      m.geometry = G("ring:" + r + ":" + tube, () => new THREE2.TorusGeometry(r, tube, 4, r < 20 ? 24 : 40));
      m.scale.setScalar(1);
      return m;
    }
    function crack(parent, points, material2, r = 0.23) {
      for (let i = 1; i < points.length; i++) beam(parent, points[i - 1], points[i], r, material2);
    }
    function crystal(shape) {
      const g = new THREE2.Group(), outer = outline(shape, 49), inner = outline(shape, 46);
      plate(g, "crystalBase:" + shape, outer, 23, 3, mat.crystalSide, -6);
      plate(g, "crystalTop:" + shape, outline(shape, 49), 7, 2.2, mat.crystal, 0);
      plate(g, "crystalLight:" + shape, inner, 1.2, 0.45, mat.crystalEdge, -7.5);
      plate(g, "crystalHeel:" + shape, outline(shape, 42), 6, 1.5, mat.crystal, -28);
      rim(g, outline(shape, 46), -0.6, mat.crystalEdge, 0.48);
      crack(g, [[-36, 0.18, 14], [-24, 0.18, 8], [-16, 0.18, 11], [-7, 0.18, 6]], mat.icePale, 0.25);
      crack(g, [[33, 0.18, -30], [19, 0.18, -24], [23, 0.18, -15]], mat.crystalEdge, 0.29);
      const sides = shape === "circle" ? 8 : 4;
      for (let i = 0; i < sides; i++) {
        const a = i / sides * Math.PI * 2 + (shape === "circle" ? 0 : Math.PI / 4), r = shape === "circle" ? 45 : 57;
        const jewel = mesh(g, slab("crystalInset", roundedShape(6, 17, 2), 2, 0.6), mat.crystalEdge, Math.cos(a) * r, -15, Math.sin(a) * r);
        jewel.rotation.set(Math.PI / 2, -a, 0);
      }
      return g;
    }
    function iceIsland(shape, variant) {
      const g = new THREE2.Group(), outlineShape = outline(shape, 49, variant);
      plate(g, "iceBody:" + shape + variant, outlineShape, 26, 3.5, mat.ice, -5);
      plate(g, "iceLight:" + shape + variant, outline(shape, 46, variant), 9, 2.7, mat.icePale, -23);
      plate(g, "snowTop:" + shape + variant, outline(shape, 50, variant), 8, 3.2, mat.snow, 0);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4, r = shape === "circle" ? 46 : i % 2 ? 62 : 47;
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        mesh(g, sphere, mat.snow, x, -4.4, z, 5.6, 2.8, 6.5);
      }
      crack(g, [[-34, 0.22, 15], [-26, 0.22, 10], [-13, 0.22, 13]], mat.icePale, 0.24);
      crack(g, [[39, -10, -23], [37, -20, -19], [31, -28, -17]], mat.icePale, 0.48);
      return g;
    }
    function block(kind) {
      const g = new THREE2.Group(), s = roundedShape(100, 100, 1);
      if (kind === 0) {
        plate(g, "earth", s, 54, 0.8, mat.earth, -5);
        plate(g, "grass", s, 6, 0.7, mat.grass, 0);
        for (const x of [-38, 38]) for (const z of [-38, 38]) mesh(g, box, mat.grass, x, -8, z, 18, 6, 18);
      } else if (kind === 1) {
        plate(g, "stone", s, 49, 1.2, mat.stone, 0);
        plate(g, "stonePlinth", roundedShape(104, 104, 2), 7, 1.2, mat.stone, -43);
        for (const x of [-36, 36]) for (const z of [-36, 36]) mesh(g, box, mat.iron, x, -43, z, 7, 6, 7);
      } else {
        plate(g, "chest", roundedShape(100, 100, 2.6), 49, 1.4, mat.wood, 0);
        const strip = slab("strap", roundedShape(7, 101, 1), 49, 0.5);
        for (const x of [-34, 34]) mesh(g, strip, mat.iron, x, 0.3, 0);
        for (const z of [-50.5, 50.5]) {
          mesh(g, box, mat.iron, 0, -12, z, 100, 3, 1.2);
          mesh(g, box, mat.iron, 0, -43, z, 100, 4, 1.3);
          mesh(g, slab("lock", roundedShape(10, 14, 1.4), 3, 0.5), mat.brass, 0, -21, z).rotation.x = Math.PI / 2;
          for (const x of [-34, 34]) for (const y of [-8, -37]) mesh(g, sphere, mat.brass, x, y, z + Math.sign(z) * 0.9, 1.5, 1.5, 0.9);
        }
      }
      return g;
    }
    function lotus() {
      const g = new THREE2.Group();
      const geo = G("leaf", () => {
        const p = [], uv = [], idx = [], n = 64, rows = 5;
        for (let row = 0; row <= rows; row++) for (let i = 0; i <= n; i++) {
          const a = i / n * Math.PI * 2, r = row / rows * 51;
          const edge = 1 + 0.025 * Math.sin(a * 7) + 0.018 * Math.cos(a * 11);
          const notch = Math.pow(Math.max(0, Math.cos(a - 0.38)), 65) * 0.16 * Math.pow(row / rows, 3);
          p.push(Math.cos(a) * r * edge * (1 - notch), -0.22 - Math.pow(row / rows, 6) * 1.7, Math.sin(a) * r * edge * (1 - notch));
          uv.push(0.5 + Math.cos(a) * row / rows / 2, 0.5 + Math.sin(a) * row / rows / 2);
        }
        for (let row = 0; row < rows; row++) for (let i = 0; i < n; i++) {
          const a = row * (n + 1) + i, b = a + n + 1;
          idx.push(a, b, a + 1, a + 1, b, b + 1);
        }
        const geo2 = new THREE2.BufferGeometry();
        geo2.setAttribute("position", new THREE2.Float32BufferAttribute(p, 3));
        geo2.setAttribute("uv", new THREE2.Float32BufferAttribute(uv, 2));
        geo2.setIndex(idx);
        geo2.computeVertexNormals();
        return geo2;
      });
      const leafMat = material("leafDouble", { color: "#538d6c", side: THREE2.DoubleSide, roughness: 0.46, clearcoat: 0.36 });
      mesh(g, geo, leafMat);
      plate(g, "leafBack", outline("circle", 49), 2, 0.8, mat.leaf, -2.1);
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2, r = 45;
        crack(g, [[Math.cos(a) * 8, 0.06, Math.sin(a) * 8], [Math.cos(a + 0.04) * r * 0.6, 0.02, Math.sin(a + 0.04) * r * 0.6], [Math.cos(a) * r, -0.65, Math.sin(a) * r]], mat.vein, 0.18);
      }
      const flower = new THREE2.Group();
      flower.position.set(-29, 2, 30);
      g.add(flower);
      for (let j = 0; j < 2; j++) for (let i = 0; i < 7; i++) {
        const a = i / 7 * Math.PI * 2 + j * 0.35, r = j ? 4.1 : 6.5;
        const petal = mesh(flower, sphere, j ? mat.petalLight : mat.petal, Math.cos(a) * r, 3 + j * 2, Math.sin(a) * r, 3.2, 2.9, 8 - j * 2);
        petal.rotation.set(0.48, Math.PI / 2 - a, 0);
      }
      mesh(flower, sphere, mat.amber, 0, 5.7, 0, 3, 2, 3);
      return g;
    }
    function mechanism(shape) {
      const g = new THREE2.Group(), outer = outline(shape, 50);
      plate(g, "cityLower:" + shape, outer, 29, 3.5, mat.iron, -8);
      plate(g, "cityBrass:" + shape, outline(shape, 50), 4, 1.1, mat.brass, -5);
      plate(g, "cityDeck:" + shape, outline(shape, 47.5), 6, 1.8, mat.wet, 0);
      rim(g, outline(shape, 44.5), 0.1, mat.brass, 0.65);
      if (shape === "circle") insetRing(g, 37, 0.1, mat.brass, 0.36);
      for (const x of [-34, 34]) for (const z of [-34, 34]) {
        if (shape === "circle") {
          const r = Math.hypot(x, z);
          if (r > 48) continue;
        }
        mesh(g, sphere, mat.brass, x, 0.25, z, 1.4, 0.6, 1.4);
      }
      for (const sign of [-1, 1]) {
        for (let x = -28; x <= 28; x += 8) mesh(g, box, mat.darkMetal, x, -17, sign * 48, 4, 8, 2);
        mesh(g, slab("cityLamp", roundedShape(21, 3, 1), 1.4, 0.4), mat.amber, 0, -26, sign * 48).rotation.x = Math.PI / 2;
      }
      const turbine = mesh(g, cylinder, mat.darkMetal, 0, -36, 0, 24, 11, 24);
      for (let i = 0; i < 7; i++) {
        const a = i * Math.PI * 2 / 7;
        const m = mesh(g, box, mat.brass, Math.cos(a) * 15, -42, Math.sin(a) * 15, 13, 1.1, 4);
        m.rotation.y = -a + 0.45;
      }
      return g;
    }
    function fan(parent, x, z, scale = 1, y = -14) {
      const f = new THREE2.Group();
      f.position.set(x, y, z);
      f.scale.setScalar(scale);
      parent.add(f);
      const body = mesh(f, cylinder, mat.darkMetal, 0, -2, 0, 13, 10, 13);
      insetRing(f, 12.2, 3, mat.metal, 1.3);
      insetRing(f, 10.3, 3.3, mat.blue, 0.75);
      mesh(f, cylinder, mat.iron, 0, 2, 0, 10.2, 1, 10.2);
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3, m = mesh(f, box, mat.metal, Math.cos(a) * 5, 3, Math.sin(a) * 5, 10, 1, 2.2);
        m.rotation.y = -a + 0.5;
      }
      mesh(f, sphere, mat.blue, 0, 4, 0, 2.8, 1.1, 2.8);
    }
    function flight(wing, shape) {
      const g = new THREE2.Group();
      if (wing) {
        const s = new THREE2.Shape();
        s.moveTo(-106, -33);
        s.quadraticCurveTo(-115, -22, -105, -14);
        s.lineTo(-62, 46);
        s.quadraticCurveTo(-55, 55, -43, 55);
        s.lineTo(43, 55);
        s.quadraticCurveTo(55, 55, 62, 46);
        s.lineTo(105, -14);
        s.quadraticCurveTo(115, -22, 106, -33);
        s.lineTo(31, -57);
        s.quadraticCurveTo(0, -63, -31, -57);
        s.closePath();
        plate(g, "wing", s, 8, 2.5, mat.metal, -2);
        plate(g, "wingDeck", roundedShape(108, 104, 10), 4, 1.4, mat.metal, 0);
        for (const z of [-24, 24]) mesh(g, slab("wingGrip", roundedShape(70, 27, 7), 0.8, 0.25), mat.carbon, 0, 0.15, z);
        for (const sign of [-1, 1]) {
          const rail = mesh(g, slab("wingRail", roundedShape(8, 65, 3), 3, 1), mat.blue, sign * 78, -1, -4);
          rail.rotation.y = sign * 0.63;
          fan(g, sign * 80, -24, 0.95, -2.5);
          beam(g, [sign * 46, -6, -18], [sign * 80, -6, -24], 3, mat.darkMetal);
          const tail = mesh(g, slab("wingFin", roundedShape(5, 34, 1.7), 15, 1), mat.blue, sign * 63, -2, 36);
          tail.rotation.z = sign * 0.22;
          for (let i = 0; i < 3; i++) {
            const seam = mesh(g, box, mat.darkMetal, sign * (76 + i * 8), -1.2, 10 - i * 7, 1, 0.8, 22);
            seam.rotation.y = sign * 0.63;
          }
        }
        for (const x of [-38, 38]) mesh(g, box, mat.blue, x, 0.2, 0, 1.5, 1, 73);
      } else {
        plate(g, "boardHull", roundedShape(116, 164, 23), 12, 4, mat.metal, -3);
        plate(g, "boardBlue", roundedShape(113, 160, 21), 3, 1.2, mat.blue, -2);
        plate(g, "boardDeck", roundedShape(108, 152, 18), 4, 1.5, mat.metal, 0);
        for (const z of [-24, 24]) mesh(g, slab("boardGrip", roundedShape(78, 30, 7), 0.8, 0.25), mat.carbon, 0, 0.2, z);
        for (const sign of [-1, 1]) {
          for (const z of [-49, 49]) {
            beam(g, [sign * 46, -6, z], [sign * 67, -6, z], 3.2, mat.darkMetal);
            beam(g, [sign * 48, -7, z - Math.sign(z) * 13], [sign * 66, -5, z], 1.8, mat.metal);
            fan(g, sign * 67, z, 0.94, -2.7);
            mesh(g, sphere, mat.blue, sign * 51, -3.5, z, 3.4, 1.8, 3.4);
          }
          const heel = mesh(g, slab("boardEnd", roundedShape(65, 11, 4), 4, 1.2), mat.darkMetal, 0, 0.2, sign * 65);
          mesh(g, slab("boardLight", roundedShape(23, 3, 1), 1, 0.3), mat.glow, 0, -6, sign * 82).rotation.x = Math.PI / 2;
        }
        for (const x of [-44, 44]) mesh(g, box, mat.blue, x, 0.15, 0, 1.5, 1, 95);
      }
      rim(g, outline(shape, 49), 0.14, mat.glow, 0.48);
      return g;
    }
    function mergeStatic(root, key) {
      root.updateMatrixWorld(true);
      const groups = /* @__PURE__ */ new Map();
      root.traverse((node) => {
        if (!node.isMesh) return;
        if (!groups.has(node.material)) groups.set(node.material, []);
        groups.get(node.material).push(node);
      });
      const result = new THREE2.Group();
      for (const [material2, nodes] of groups) {
        const geometry = G("merged:" + key + ":" + material2.id, () => {
          const position = [], normal = [], uv = [];
          for (const node of nodes) {
            const part = node.geometry.index ? node.geometry.toNonIndexed() : node.geometry.clone();
            part.applyMatrix4(node.matrixWorld);
            const a = part.attributes;
            position.push(...a.position.array);
            normal.push(...a.normal.array);
            if (a.uv) uv.push(...a.uv.array);
            else for (let i = 0; i < a.position.count; i++) uv.push(0, 0);
            part.dispose();
          }
          const merged = new THREE2.BufferGeometry();
          merged.setAttribute("position", new THREE2.Float32BufferAttribute(position, 3));
          merged.setAttribute("normal", new THREE2.Float32BufferAttribute(normal, 3));
          merged.setAttribute("uv", new THREE2.Float32BufferAttribute(uv, 2));
          merged.computeBoundingSphere();
          return merged;
        });
        mesh(result, geometry, material2);
      }
      return result;
    }
    function build(world, p, finish = false) {
      const key = visualKey(world, p, finish);
      if (!prototypes.has(key)) {
        const g = world === "road" ? antarctic ? antarctic.createLanding(p.shape, p.iceType) : iceIsland(p.shape, 0) : world === "candy" ? voxel ? voxel.createLanding(p.shape, p.id % 3) : p.shape === "circle" ? lotus() : block(p.id % 3) : world === "city" ? archive ? archive.createLanding(p.shape) : mechanism(p.shape) : laboratory ? laboratory.createLanding(visualShape(world, p), p.id % 2) : flight(p.id % 2 === 1, p.shape);
        const merged = mergeStatic(g, key);
        merged.userData.key = key;
        prototypes.set(key, merged);
      }
      const root = prototypes.get(key).clone(true);
      const capMat = getTopDeckMaterial(world);
      if (capMat) {
        const cap = new THREE2.Mesh(visualShape(world, p) === "circle" ? topCircleGeo : topSquareGeo, capMat);
        cap.position.y = 0.24;
        cap.receiveShadow = true;
        cap.castShadow = false;
        root.add(cap);
      }
      if (p.anomalySpore) {
        for (const [sx, sz] of [[-36, -36], [36, -36], [-36, 36], [36, 36]]) {
          const orb = new THREE2.Mesh(sporeGeo, sporeMat);
          orb.position.set(sx, 4.5, sz);
          root.add(orb);
        }
      }
      if (finish) attachFinishLandmark(root, world);
      root.userData.key = key;
      root.userData.platformId = p.id;
      scene.add(root);
      return root;
    }
    function update(world, platforms, time, goalHops = 0) {
      if (world !== activeWorld) {
        for (const g of roots.values()) scene.remove(g);
        roots.clear();
        activeWorld = world;
      }
      const ids = /* @__PURE__ */ new Set();
      for (const p of platforms) {
        ids.add(p.id);
        let g = roots.get(p.id);
        const isFinish = Boolean(goalHops && p.id === goalHops);
        const key = visualKey(world, p, isFinish);
        if (g && g.userData.key !== key) {
          scene.remove(g);
          roots.delete(p.id);
          g = null;
        }
        if (!g) {
          g = build(world, p, isFinish);
          roots.set(p.id, g);
        }
        const age = time - (p.createdAt || 0), lift = p.id > 2 && age < 0.35 ? Math.pow(1 - Math.max(0, age) / 0.35, 3) * -25 : 0;
        const collapse = p.collapsedAt === void 0 ? 0 : Math.min(140, 420 * Math.pow(Math.max(0, time - p.collapsedAt), 2));
        g.position.set(p.z, p.h + (p.surgeY || 0) + lift - collapse, p.x);
        g.scale.setScalar(p.r / 50);
        if (world === "city" && p.dock) archive?.syncDock(g, p);
        g.visible = p.collapsedAt === void 0 || collapse < 140;
      }
      for (const [id, g] of roots) if (!ids.has(id)) {
        scene.remove(g);
        roots.delete(id);
      }
    }
    function dispose() {
      for (const g of impactGeometry.values()) g.dispose();
      impactGeometry.clear();
      topSquareGeo.dispose();
      topCircleGeo.dispose();
      sporeGeo.dispose();
      for (const g of roots.values()) scene.remove(g);
      roots.clear();
      prototypes.clear();
      for (const g of geometries.values()) g.dispose();
      for (const m of materials.values()) m.dispose();
      for (const t of textures) t.dispose();
    }
    return { update, dispose, getVisual: (id) => roots.get(id), getToastStatus: () => "archived" };
  }
  var init_world_platforms = __esm({
    "../../../.doubao/lark-chats/2026-11-29/new-chat/\u56DB\u5173\u8FC1\u79FB-\u672C\u8F6E\u6536\u53E3/\u5F53\u524D\u539F\u573A\u666F\u9002\u914D/world-platforms.js"() {
      init_food_visual_config();
      init_egg_impact();
      init_egg_landings();
      init_food_visual_config();
    }
  });

  // ../../../.doubao/lark-chats/2026-11-29/new-chat/四关迁移-本轮收口/当前原场景适配/world-space.js
  var world_space_exports = {};
  __export(world_space_exports, {
    createWorldSpace: () => createWorldSpace
  });
  init_food_visual_config();
  var themes = {
    road: { sky: "#8fc8ee", fog: "#b5d5ea", ground: "#125986", exposure: 0.98 },
    candy: { sky: "#d8dec8", fog: "#e5d7be", ground: "#40a9b5", exposure: 1.03 },
    city: { sky: "#94a3ab", fog: "#8797a0", ground: "#3d4850", exposure: 1.05 },
    sky: { sky: "#4e5c66", fog: "#5c6b75", ground: "#364048", exposure: 1.08 }
  };
  var forward = new THREE.Vector3(0.604, -0.52, 0.604).normalize();
  var right = new THREE.Vector3(1, 0, -1).normalize();
  var up = new THREE.Vector3().crossVectors(forward, right);
  var sample = (i, j) => {
    const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };
  function createWorldSpace(canvas, onFallback) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    if (renderer.outputColorSpace !== THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(39, 1, 3, 15e3);
    const horizon = new THREE.Color();
    scene.fog = new THREE.Fog(horizon, 1350, 4600);
    const fill = new THREE.HemisphereLight("#cfeaff", "#66849e", 0.85);
    const key = new THREE.DirectionalLight("#fff5e6", 3);
    key.position.set(-360, 630, -220);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -650;
    key.shadow.camera.right = 650;
    key.shadow.camera.top = 650;
    key.shadow.camera.bottom = -650;
    key.shadow.camera.near = 40;
    key.shadow.camera.far = 1600;
    key.shadow.normalBias = 0.45;
    key.shadow.bias = -15e-5;
    key.shadow.radius = 3;
    scene.add(key.target);
    const rim = new THREE.DirectionalLight("#90dfff", 1.35);
    rim.position.set(260, 220, 450);
    scene.add(fill, key, rim);
    // 3D volumetric gradient spotlight rig + dynamic point light cast onto hero & finish landmark
    const finalePoint = new THREE.PointLight("#68f2ff", 0, 420, 1.4);
    scene.add(finalePoint);
    const makeBeamMat = () => new THREE.ShaderMaterial({
      uniforms: {
        uBottomColor: { value: new THREE.Color("#68f2ff") },
        uTopColor: { value: new THREE.Color("#e4ffff") },
        uIntensity: { value: 0 }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          vNormalV = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uBottomColor;
        uniform vec3 uTopColor;
        uniform float uIntensity;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewPos;
        void main() {
          float vFade = smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.14, vUv.y);
          float edge = pow(abs(dot(normalize(vNormalV), normalize(vViewPos))), 1.45);
          vec3 col = mix(uBottomColor, uTopColor, vUv.y);
          gl_FragColor = vec4(col, vFade * edge * uIntensity);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const beamOuterMat = makeBeamMat();
    const beamInnerMat = makeBeamMat();
    const poolMat = new THREE.MeshBasicMaterial({ color: "#76f4ff", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const finaleRig = new THREE.Group();
    const beamOuter = new THREE.Mesh(new THREE.CylinderGeometry(28, 108, 340, 32, 1, true), beamOuterMat);
    beamOuter.position.y = 165;
    const beamInner = new THREE.Mesh(new THREE.CylinderGeometry(12, 62, 320, 28, 1, true), beamInnerMat);
    beamInner.position.y = 155;
    const beamPool = new THREE.Mesh(new THREE.CircleGeometry(82, 32), poolMat);
    beamPool.rotation.x = -Math.PI / 2;
    beamPool.position.y = 1.2;
    finaleRig.add(beamOuter, beamInner, beamPool);
    finaleRig.visible = false;
    scene.add(finaleRig);
    const finaleColors = {
      road: ["#58ebff", "#e8ffff"],
      candy: ["#ffcf5c", "#fff7d9"],
      city: ["#3cf2c8", "#dcfff4"],
      sky: ["#4eeeff", "#ffd06b"]
    };
    // 16:9 Dreamina panoramic sky backdrop softly blended into scene.fog at bottom
    const skyTextures = {};
    const skyBackdropMat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: null },
        uFog: { value: horizon },
        uHasMap: { value: 0 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform vec3 uFog;
        uniform float uHasMap;
        varying vec2 vUv;
        void main() {
          vec3 col = uHasMap > 0.5 ? texture2D(uMap, vUv).rgb : uFog;
          float bottomFade = smoothstep(0.02, 0.20, vUv.y);
          float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
          vec3 finalCol = mix(uFog, col, bottomFade * (0.65 + 0.35 * edgeFade));
          gl_FragColor = vec4(finalCol, bottomFade * 0.92);
        }
      `,
      transparent: true,
      depthWrite: false,
      fog: false
    });
    const skyBackdropGeo = new THREE.PlaneGeometry(7600, 4275);
    const skyBackdrop = new THREE.Mesh(skyBackdropGeo, skyBackdropMat);
    skyBackdrop.renderOrder = -10;
    skyBackdrop.frustumCulled = false;
    scene.add(skyBackdrop);
    function ensureSkyTexture(world) {
      if (skyTextures[world]) return skyTextures[world];
      const tex = host.bakedTexture(THREE, "sky-" + world + ".webp");
      tex.colorSpace = THREE.SRGBColorSpace;
      skyTextures[world] = tex;
      return tex;
    }
    const environmentTargets = /* @__PURE__ */ new Map();
    function studioReflection(kind) {
      if (environmentTargets.has(kind)) return environmentTargets.get(kind);
      const lighting = new THREE.Scene();
      let roomColor = "#72849c", background = "#9faebf", hasRoom = true, cardSide = THREE.DoubleSide, cards = [
        { position: [-6, 5, -5], size: [5, 9], color: "#ffffff", radiance: 1 },
        { position: [4, 7, 3], size: [8, 5], color: "#dcefff", radiance: 1 },
        { position: [0, 3, 8], size: [6, 10], color: "#8acbff", radiance: 1 }
      ], blur = 0.09, far = 100;
      if (kind === "food") {
        roomColor = FOOD_STUDIO.reflection.room;
        background = roomColor;
        blur = FOOD_STUDIO.reflection.blur;
        cards = FOOD_STUDIO.reflection.panels.map((panel) => ({ position: panel.position, size: panel.size, color: panel.color, radiance: panel.radiance }));
      } else if (kind === "foodRender") {
        roomColor = FOOD_RENDER_CONFIG.environment.room;
        background = roomColor;
        blur = FOOD_RENDER_CONFIG.environment.blur;
        cards = cards.map((card, i) => ({ ...card, color: FOOD_RENDER_CONFIG.environment.cards[i] }));
      } else {
        roomColor = "#70777b";
        background = roomColor;
        hasRoom = false;
        cardSide = THREE.FrontSide;
        blur = 0.065;
        far = 50;
        cards = [
          { position: [3.5, 5.5, 7], size: [9, 5], color: "#fff8ed", radiance: 3.8 },
          { position: [-5.5, 4, -5], size: [6.5, 4], color: "#e6eff0", radiance: 1.9 },
          { position: [-7, -1, 3], size: [2.8, 11], color: "#b1c4c9", radiance: 0.55 },
          { position: [3, -2, -7], size: [7, 7], color: "#2b3032", radiance: 1 }
        ];
      }
      lighting.background = new THREE.Color(background);
      let room;
      if (hasRoom) {
        room = new THREE.Mesh(new THREE.BoxGeometry(20, 16, 20), new THREE.MeshBasicMaterial({ color: roomColor, side: THREE.BackSide }));
        lighting.add(room);
      }
      const panels = [];
      for (const panel of cards) {
        const material = new THREE.MeshBasicMaterial({ color: panel.color, side: cardSide });
        material.color.multiplyScalar(panel.radiance);
        const card = new THREE.Mesh(new THREE.PlaneGeometry(...panel.size), material);
        card.position.fromArray(panel.position);
        card.lookAt(0, 0, 0);
        lighting.add(card);
        panels.push(card);
      }
      const filter = new THREE.PMREMGenerator(renderer);
      const target = filter.fromScene(lighting, blur, 0.1, far, { size: 128 });
      filter.dispose();
      room?.geometry.dispose();
      room?.material.dispose();
      for (const card of panels) {
        card.geometry.dispose();
        card.material.dispose();
      }
      environmentTargets.set(kind, target);
      return target;
    }
    function environmentFor(world) {
      return studioReflection(world === "sky" ? "lab" : "generic");
    }
    function environmentIntensityFor(world) {
      if (world === "sky") return 0.92;
      if (world === "city") return 0.66;
      if (world === "road") return 0.48;
      if (world === "candy") return 0.6;
      return 0.72;
    }
    let penguins, scenery, antarctic, archive, voxel, voxelWhale, laboratory, platforms;
    let l2Response = null, l2LastId = -1;
    const kits = {};
    const chunks = /* @__PURE__ */ new Map();
    const worldLoads = /* @__PURE__ */ new Map(), platformKits = /* @__PURE__ */ new Map();
    let selectedWorld, disposed = false;
    async function ensureWorldKit(world) {
      if (disposed) throw new Error("World space is disposed");
      if (world === "meadow") throw new Error("Archived breakfast world has been removed");
      if (world === "road" && !antarctic) {
        const [land, animals, response] = await Promise.all([Promise.resolve().then(() => (init_world_antarctic(), world_antarctic_exports)), Promise.resolve().then(() => (init_world_penguins(), world_penguins_exports)), Promise.resolve().then(() => (init_l2_response(), l2_response_exports))]);
        if (disposed) throw new Error("World space is disposed");
        antarctic = land.createAntarcticKit(THREE, renderer, scene, {
          reflectionInterval: () => host.coarse || qualityName === "low" ? 5 : 3
        });
        penguins = animals.createPenguinKit(THREE);
        l2Response = response.createL2Response();
        l2LastId = -1;
      }
      if (world === "city" && !archive) {
        const module = await Promise.resolve().then(() => (init_world_archive(), world_archive_exports));
        if (disposed) throw new Error("World space is disposed");
        archive = module.createArchiveKit(THREE, scene);
        kits.city = archive;
      }
      if (world === "candy" && !voxel) {
        const [worldModule, actorModule, library] = await Promise.all([Promise.resolve().then(() => (init_world_voxel(), world_voxel_exports)), Promise.resolve().then(() => (init_voxel_whale(), voxel_whale_exports)), Promise.resolve().then(() => (init_food_asset_library(), food_asset_library_exports))]);
        if (disposed) throw new Error("World space is disposed");
        voxel = worldModule.createVoxelKit(THREE, scene);
        voxelWhale = actorModule.createVoxelWhale(THREE, scene, { load: library.loadFoodAsset, release: library.releaseFoodAsset });
        kits.candy = voxel;
        voxel.setRoute([]);
      }
      if (world === "sky" && !laboratory) {
        const module = await Promise.resolve().then(() => (init_world_laboratory(), world_laboratory_exports));
        if (disposed) throw new Error("World space is disposed");
        laboratory = module.createLaboratoryKit(THREE, scene);
        kits.sky = laboratory;
      }
      if (!kits[world] && !["road", "meadow", "city", "candy", "sky"].includes(world)) {
        const module = await Promise.resolve().then(() => (init_world_scenery(), world_scenery_exports));
        if (scenery == null) scenery = module.createSceneryKit(THREE);
        kits[world] = null;
      }
    }
    function selectPreparedWorld(world) {
      if (disposed || selectedWorld !== world) return;
      platforms = platformKits.get(world);
      scene.environment = environmentFor(world).texture;
      scene.environmentIntensity = environmentIntensityFor(world);
    }
    function prepareWorld(world, { select = true } = {}) {
      if (disposed) return Promise.reject(new Error("World space is disposed"));
      if (select) selectedWorld = world;
      if (worldLoads.has(world)) {
        return worldLoads.get(world).then(() => selectPreparedWorld(world));
      }
      const load = (async () => {
        const [module] = await Promise.all([Promise.resolve().then(() => (init_world_platforms(), world_platforms_exports)), ensureWorldKit(world)]);
        if (disposed) throw new Error("World space is disposed");
        const platformKit = platformKits.get(world) || module.createPlatformKit(THREE, scene, antarctic, archive, null, voxel, laboratory);
        platformKits.set(world, platformKit);
        const dependencies = [];
        if (world === "candy") dependencies.push(voxelWhale.prepare());
        if (world === "city") dependencies.push(archive.prepare());
        if (world === "sky") dependencies.push(laboratory.prepare());
        ensureSkyTexture(world);
        dependencies.push(Promise.resolve().then(() => environmentFor(world)));
        await Promise.all(dependencies);
        if (disposed) throw new Error("World space is disposed");
        selectPreparedWorld(world);
      })().catch((error) => {
        worldLoads.delete(world);
        throw error;
      });
      worldLoads.set(world, load);
      return load;
    }
    let themeName, routeKey, width = 0, height = 0, eyeDepth = 1, focal = 1, originX = 0, originY = 0, centerX = 0, centerZ = 0;
    let frameNumber = 0, lastSampleAt = 0, frameSum = 0, frameSamples = 0, qualityReductions = 0;
    const qualityLevels = { high: { dpr: 2, shadow: 1024 }, mid: { dpr: 1.5, shadow: 768 }, low: { dpr: 1, shadow: 512 } };
    let qualityName = host.coarse ? "mid" : "high", manualQuality = false;
    let pixelRatio = Math.min(qualityLevels[qualityName].dpr, host.pixelRatio || 1);
    function setQuality(name, { manual = true } = {}) {
      if (!Object.hasOwn(qualityLevels, name)) return false;
      qualityName = name;
      manualQuality = manual;
      qualityReductions = 0;
      frameSum = 0;
      frameSamples = 0;
      const setting = qualityLevels[name];
      pixelRatio = Math.min(setting.dpr, host.pixelRatio || 1);
      renderer.setPixelRatio(pixelRatio);
      if (width && height) renderer.setSize(width, height, false);
      const shadow = key?.shadow;
      if (shadow && shadow.mapSize.x !== setting.shadow) {
        shadow.map?.dispose();
        shadow.map = null;
        shadow.mapPass?.dispose();
        shadow.mapPass = null;
        shadow.mapSize.set(setting.shadow, setting.shadow);
        shadow.needsUpdate = true;
      }
      canvas.dataset.quality = qualityName;
      canvas.dataset.pixelRatio = String(pixelRatio);
      return true;
    }
    setQuality(qualityName, { manual: false });
    function batchChunk(chunk) {
      chunk.updateMatrixWorld(true);
      if (themeName === "road" || themeName === "city" || themeName === "sky" || themeName === "meadow") {
        const buckets = /* @__PURE__ */ new Map();
        chunk.traverse((node) => {
          if (!node.isMesh || node.isInstancedMesh || Array.isArray(node.material) || themeName === "meadow" && node.material.transparent) return;
          for (let p = node; p && p !== chunk; p = p.parent) if (p.userData.noBatch || p.userData.iceDecor) return;
          if (!buckets.has(node.material)) buckets.set(node.material, []);
          buckets.get(node.material).push(node);
        });
        for (const [material, nodes] of buckets) {
          if (nodes.length < 2) continue;
          const parts = nodes.map((node) => {
            const g2 = node.geometry.index ? node.geometry.toNonIndexed() : node.geometry.clone();
            return g2.applyMatrix4(node.matrixWorld);
          });
          const count = parts.reduce((sum, g2) => sum + g2.attributes.position.count, 0), g = new THREE.BufferGeometry();
          for (const [name, size] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3]]) {
            if (!parts.some((p) => p.attributes[name])) continue;
            const values = new Float32Array(count * size);
            if (name === "color") values.fill(1);
            let offset = 0;
            for (const p of parts) {
              const attribute = p.attributes[name];
              if (attribute) values.set(attribute.array, offset);
              offset += p.attributes.position.count * size;
            }
            g.setAttribute(name, new THREE.BufferAttribute(values, size));
          }
          parts.forEach((p) => p.dispose());
          g.computeBoundingSphere();
          const merged = new THREE.Mesh(g, material);
          merged.userData.ownedGeometry = true;
          merged.castShadow = nodes.some((n) => n.castShadow);
          merged.receiveShadow = true;
          merged.renderOrder = nodes[0].renderOrder;
          chunk.add(merged);
          nodes.forEach((n) => n.removeFromParent());
        }
        if (themeName === "meadow") {
          const instances = /* @__PURE__ */ new Map();
          chunk.traverse((node) => {
            if (!node.isInstancedMesh || Array.isArray(node.material)) return;
            const key2 = node.geometry.id + ":" + node.material.id;
            if (!instances.has(key2)) instances.set(key2, []);
            instances.get(key2).push(node);
          });
          const matrix = new THREE.Matrix4();
          for (const nodes of instances.values()) {
            if (nodes.length < 2) continue;
            const batch = new THREE.InstancedMesh(nodes[0].geometry, nodes[0].material, nodes.reduce((n, m) => n + m.count, 0));
            let offset = 0;
            for (const node of nodes) {
              for (let i = 0; i < node.count; i++) {
                node.getMatrixAt(i, matrix);
                matrix.premultiply(node.matrixWorld);
                batch.setMatrixAt(offset++, matrix);
              }
              node.removeFromParent();
              node.dispose();
            }
            batch.castShadow = nodes.some((n) => n.castShadow);
            batch.receiveShadow = true;
            batch.computeBoundingSphere();
            chunk.add(batch);
          }
        }
        return;
      }
      const groups = /* @__PURE__ */ new Map();
      chunk.traverse((node) => {
        if (!node.isMesh || node.isSkinnedMesh || node.isInstancedMesh || node.userData.ownedGeometry || node.material.transparent) return;
        let current = node;
        while (current && current !== chunk) {
          if (current.userData.noBatch || current.userData.iceDecor) return;
          current = current.parent;
        }
        if (Array.isArray(node.material)) return;
        const key2 = node.geometry.id + ":" + node.material.id;
        if (!groups.has(key2)) groups.set(key2, []);
        groups.get(key2).push(node);
      });
      for (const models of groups.values()) {
        if (models.length < 2) continue;
        const batch = new THREE.InstancedMesh(models[0].geometry, models[0].material, models.length);
        models.forEach((m, i) => {
          batch.setMatrixAt(i, m.matrixWorld);
          m.removeFromParent();
        });
        batch.castShadow = models.some((m) => m.castShadow);
        batch.receiveShadow = true;
        batch.computeBoundingSphere();
        chunk.add(batch);
      }
    }
    function kitReady(world) {
      switch (world) {
        case "road":
          return Boolean(antarctic && penguins && typeof antarctic.populate === "function" && typeof antarctic.addColonyShelf === "function");
        case "city":
          return Boolean(archive && typeof archive.populate === "function");
        case "candy":
          return Boolean(voxel && typeof voxel.populate === "function");
        case "sky":
          return Boolean(laboratory && typeof laboratory.populate === "function");
        case "meadow":
          return Boolean(kitchen && typeof kitchen.populate === "function");
        default:
          return Boolean(kits[world] && kits[world].populate || scenery?.populate);
      }
    }
    function buildChunk(index) {
      if (!kitReady(themeName)) return;
      const chunk = new THREE.Group();
      scene.add(chunk);
      const axis = index * 405;
      const place = (distance, advance = 0) => [axis + advance + distance, axis + advance - distance];
      if (themeName === "road") antarctic.populate(chunk, index, place);
      else if (themeName === "city") archive.populate(chunk, index, place);
      else if (kits[themeName]) kits[themeName].populate(chunk, index);
      else scenery.populate(chunk, themeName, index, place);
      if (themeName === "road") {
        const side = index % 2 === 0 ? 1 : -1;
        const [x, z] = place(side * (151 + sample(index, 3) * 10), 55);
        const feet = antarctic.addColonyShelf(chunk, x, z, side);
        const shelfRoot = antarctic.getColonyRoot();
        for (let i = 0; i < 3; i++) {
          penguins.add(shelfRoot || chunk, { x: (i - 1) * 27, y: feet, z: i === 1 ? 14 : 0, scale: i === 1 ? 1.08 : 0.84, redCap: i === 2, seed: index * 5 + i });
        }
      }
      chunk.traverse((node) => {
        if (node.isMesh && !node.material.transparent && !node.userData.noShadow && node.scale.y < 220) node.castShadow = true;
      });
      batchChunk(chunk);
      chunks.set(index, chunk);
    }
    function removeChunk(index, chunk) {
      chunk.traverse((node) => {
        if (node.userData.ownedGeometry) node.geometry.dispose();
        if (node.userData.ownedMaterial) {
          for (const material of [].concat(node.material || [])) material.dispose();
        }
        if (node.isInstancedMesh) node.dispose();
      });
      scene.remove(chunk);
      chunks.delete(index);
    }
    function update(world, view, time, gameplay = {}) {
      if (themeName && themeName !== world) platformKits.get(themeName)?.update(themeName, [], time);
      if (platformKits.has(world)) platforms = platformKits.get(world);
      if (kits[world] && (routeKey !== gameplay.sceneryKey || themeName !== world)) {
        for (const [index, chunk] of chunks) removeChunk(index, chunk);
        l2Response?.reset();
        antarctic?.footprints.reset();
        l2LastId = -1;
        routeKey = gameplay.sceneryKey;
        const route = gameplay.sceneryRoute || gameplay.platforms || [];
        kits[world].setRoute(route, gameplay.tower != null);
      }
      if (world !== themeName) {
        for (const [index, chunk] of chunks) removeChunk(index, chunk);
        themeName = world;
        const c = themes[world] || themes.road;
        scene.background = new THREE.Color(c.sky);
        horizon.set(c.fog);
        scene.fog.color.set(c.fog);
        renderer.toneMappingExposure = c.exposure;
        scene.environmentIntensity = world === "city" ? 0.55 : world === "road" ? 0.48 : 0.72;
        fill.intensity = world === "city" ? 1.1 : world === "road" ? 1.05 : 0.85;
        rim.intensity = world === "city" ? 0.65 : world === "road" ? 0.55 : 1.35;
        key.intensity = world === "road" ? 3.1 : 3;
        fill.color.set("#cfeaff");
        fill.groundColor.set("#66849e");
        rim.color.set("#90dfff");
        key.color.set("#fff5e6");
        const environment = environmentFor(world);
        scene.environment = environment.texture;
        key.shadow.normalBias = 0.45;
        key.shadow.bias = -15e-5;
        key.shadow.radius = 3;
        const skyTex = ensureSkyTexture(world);
        skyBackdropMat.uniforms.uMap.value = skyTex;
        skyBackdropMat.uniforms.uHasMap.value = skyTex ? 1 : 0;
        if (world === "candy") {
          key.color.set("#ffedc2");
          key.intensity = 3;
          fill.color.set("#e2eff4");
          fill.groundColor.set("#8b9079");
          fill.intensity = 0.93;
          rim.color.set("#d1e6ee");
          rim.intensity = 0.5;
          scene.environmentIntensity = 0.6;
          key.shadow.normalBias = 0.18;
          key.shadow.bias = -1e-4;
          key.shadow.radius = 2.5;
        }
        if (world === "city") {
          key.color.set("#f4ede2");
          key.intensity = 2.7;
          fill.color.set("#d4dbe1");
          fill.groundColor.set("#5a554f");
          fill.intensity = 0.75;
          rim.color.set("#c6d1d9");
          rim.intensity = 0.45;
          scene.environmentIntensity = 0.66;
          key.shadow.normalBias = 0.23;
        }
        if (world === "sky") {
          key.color.set("#f2f7fc");
          key.intensity = 3.2;
          fill.color.set("#d9e8f2");
          fill.groundColor.set("#576570");
          fill.intensity = 0.92;
          rim.color.set("#bfe8ff");
          rim.intensity = 0.85;
          scene.environment = environmentTargets.get("lab")?.texture || scene.environment;
          scene.environmentIntensity = 1.05;
          renderer.toneMappingExposure = 1.08;
          key.shadow.normalBias = 0.21;
          key.shadow.bias = -11e-5;
        }
        const shadowExtent = world === "sky" ? 485 : 650;
        Object.assign(key.shadow.camera, { left: -shadowExtent, right: shadowExtent, top: shadowExtent, bottom: -shadowExtent });
        key.shadow.camera.updateProjectionMatrix();
        scene.fog.near = world === "road" ? 2400 : 1350;
        scene.fog.far = world === "road" ? 7200 : 4600;
        canvas.dataset.foodScene = world;
        canvas.dataset.artVersion = "31";
        canvas.dataset.world = world;
      }
      const [w, h, scale, x, z, screenX, screenY] = view;
      if (!w || !h) return;
      if (w !== width || h !== height) {
        width = w;
        height = h;
        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
      }
      centerX = x;
      centerZ = z;
      originX = screenX;
      originY = screenY;
      focal = h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      eyeDepth = focal / Math.max(0.2, scale * 1.1);
      if (world === "candy") {
        scene.fog.near = eyeDepth + 380;
        scene.fog.far = eyeDepth + 2050;
      }
      if (world === "city") {
        scene.fog.near = eyeDepth + 320;
        scene.fog.far = eyeDepth + 2800;
      }
      if (world === "sky") {
        scene.fog.near = eyeDepth + 420;
        scene.fog.far = eyeDepth + 2900;
      }
      camera.position.set(z, 0, x).addScaledVector(forward, -eyeDepth);
      camera.lookAt(z, 0, x);
      camera.updateProjectionMatrix();
      camera.projectionMatrix.elements[8] = 1 - 2 * originX / w;
      camera.projectionMatrix.elements[9] = 2 * originY / h - 1;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      skyBackdrop.position.set(z, 760, x).addScaledVector(forward, 3600);
      skyBackdrop.lookAt(camera.position.x, skyBackdrop.position.y * 0.72, camera.position.z);
      const simulationTime = gameplay.time ?? time;
      const middle = Math.floor((x + z) / 810);
      for (let index = middle - 1; index <= middle + 2; index++) if (!chunks.has(index)) buildChunk(index);
      for (const [index, chunk] of chunks) if (index < middle - 1 || index > middle + 2) removeChunk(index, chunk);
      key.position.set(z - 360, 630, x - 220);
      key.target.position.set(z, 0, x);
      if (world === "candy") key.position.set(z + 196, 640, x - 436);
      if (world === "city") key.position.set(z - 260, 525, x + 410);
      if (world === "sky") key.position.set(z + 55, 620, x + 400);
      platforms?.update(world, gameplay.platforms || [], simulationTime, gameplay.goalHops);
      if (gameplay.finale && gameplay.finale.age < 2.5) {
        const age = Math.max(0, gameplay.finale.age);
        const enter = Math.min(1, age / 0.28);
        const exit = age > 1.4 ? Math.min(1, (age - 1.4) / 1.0) : 0;
        const amp = enter * (1 - exit);
        const [bot, top] = finaleColors[world] || finaleColors.sky;
        beamOuterMat.uniforms.uBottomColor.value.set(bot);
        beamOuterMat.uniforms.uTopColor.value.set(top);
        beamOuterMat.uniforms.uIntensity.value = 0.24 * amp;
        beamInnerMat.uniforms.uBottomColor.value.set(top);
        beamInnerMat.uniforms.uTopColor.value.set("#ffffff");
        beamInnerMat.uniforms.uIntensity.value = 0.34 * amp;
        poolMat.color.set(bot);
        poolMat.opacity = 0.32 * amp;
        finaleRig.visible = amp > 0.01;
        finaleRig.position.set(gameplay.finale.z, 70, gameplay.finale.x);
        finalePoint.color.set(bot);
        finalePoint.position.set(gameplay.finale.z, 138, gameplay.finale.x);
        finalePoint.intensity = 18 * amp;
      } else {
        finaleRig.visible = false;
        finalePoint.intensity = 0;
      }
      antarctic?.syncLandings(gameplay.platforms || [], simulationTime, world === "road");
      if (world === "road" && l2Response) {
        if (gameplay.currentId === 0) {
          if (l2LastId !== -1) {
            l2Response.reset();
            antarctic?.footprints.reset();
          }
          l2LastId = -1;
        } else {
          for (const landed2 of gameplay.landings || []) {
            antarctic?.footprints.noteLanding(landed2);
          }
          const landed = (gameplay.landings || []).at(-1);
          if (landed && landed.id !== l2LastId) {
            l2Response.noteLanding(landed.id, { perfect: landed.perfect, automatic: landed.automatic, point: landed }, landed.time);
            l2LastId = landed.id;
            for (const req of l2Response.drain()) penguins?.poke(req.point || 0);
          }
        }
      }
      penguins?.update(time);
      scenery?.update(time);
      antarctic?.update(time, camera, world === "road", gameplay);
      archive?.update(time, world === "city", gameplay);
      voxel?.update(time, world === "candy", camera, gameplay.platforms, gameplay.tower, gameplay.finale);
      laboratory?.update(time, world === "sky", gameplay.platforms, platforms?.getVisual, gameplay.lab, gameplay.whale, gameplay.finale);
      voxelWhale?.update({ ...gameplay.whale, visible: world === "candy" && Boolean(gameplay.whale?.visible), time });
      host.applyEnvironmentIntensity(scene);
      renderer.render(scene, camera);
      if (++frameNumber % 45 === 0) {
        canvas.dataset.drawCalls = String(renderer.info.render.calls);
        canvas.dataset.triangles = String(renderer.info.render.triangles);
        canvas.dataset.pixelRatio = String(pixelRatio);
        canvas.dataset.toastSample = platforms.getToastStatus();
      }
      const now = host.now();
      if (lastSampleAt) {
        const elapsed = now - lastSampleAt;
        if (elapsed > 3 && elapsed < 80) {
          frameSum += elapsed;
          frameSamples++;
        }
      }
      lastSampleAt = now;
      if (frameSamples >= 150) {
        if (!manualQuality && frameSum / frameSamples > 25 && pixelRatio > 1 && qualityReductions < 2) {
          pixelRatio = Math.max(1, pixelRatio - 0.25);
          qualityReductions++;
          renderer.setPixelRatio(pixelRatio);
          renderer.setSize(w, h, false);
        }
        frameSum = 0;
        frameSamples = 0;
      }
    }
    const lost = (event) => {
      event.preventDefault();
      onFallback();
    };
    canvas.addEventListener?.("webglcontextlost", lost);
    return { animation(fn) {
      renderer.setAnimationLoop(fn);
    }, update, prepareWorld, setQuality, getQuality: () => qualityName, towerTip: () => voxel?.towerTip(), project(x, z, y) {
      const dx = x - centerX, dz = z - centerZ, depth = eyeDepth + dx * forward.x + dz * forward.z + y * forward.y;
      const scale = focal / Math.max(eyeDepth * 0.35, depth);
      return { x: originX + (dx * right.x + dz * right.z) * scale, y: originY - (dx * up.x + dz * up.z + y * up.y) * scale, scale };
    }, dispose() {
      if (disposed) return;
      disposed = true;
      canvas.removeEventListener?.("webglcontextlost", lost);
      for (const [index, chunk] of chunks) removeChunk(index, chunk);
      if (whaleCaster) {
        whaleCaster.removeFromParent();
        whaleCaster.geometry.dispose();
        whaleCaster.material.map?.dispose();
        whaleCaster.material.dispose();
      }
      penguins?.dispose();
      scenery?.dispose();
      for (const kit of platformKits.values()) kit.dispose();
      antarctic?.dispose();
      archive?.dispose();
      voxel?.dispose();
      voxelWhale?.dispose();
      laboratory?.dispose();
      skyBackdropGeo.dispose();
      skyBackdropMat.dispose();
      finaleRig.removeFromParent();
      beamOuter.geometry.dispose();
      beamInner.geometry.dispose();
      beamPool.geometry.dispose();
      beamOuterMat.dispose();
      beamInnerMat.dispose();
      poolMat.dispose();
      for (const tex of Object.values(skyTextures)) tex.dispose();
      for (const target of environmentTargets.values()) target.dispose();
      key.dispose();
      renderer.dispose();
    } };
  }
  return __toCommonJS(world_space_exports);
})();

return OriginalWorld.createWorldSpace(canvas,onFailure);
}
