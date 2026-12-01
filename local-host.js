import * as THREE_NS from './vendor/three.module.js';
import { GLTFLoader } from './vendor/GLTFLoader.js';
import { createOriginalVisual } from './src/whale-original/visual.js';
import { modelFactories } from './src/whale-original/models.js';
import { originalResources, originalMedia } from './src/whale-original/resources.js';

/**
 * Local browser DI host matching the exact contract of src/lib/original-game.ts
 * (@open-dy/threejs 0.160.1 + MiniappRuntimeApi) so core game code migrates 1:1.
 */
export function createLocalOriginalGame(sceneCanvas, overlayCanvas, callbacks) {
  const THREE = {
    ...THREE_NS,
    GLTFLoader,
    WebGLRenderer: class ScopedWebGLRenderer extends THREE_NS.WebGLRenderer {
      constructor(opts = {}) {
        super({ canvas: sceneCanvas, ...opts });
      }
    },
  };
  const imageCache = new Map();
  const modelCache = new Map();
  const textureTasks = [];
  let disposed = false;
  let running = false;
  let loopFn = null;
  let rafId = 0;

  const useLocalProxy = ['127.0.0.1', 'localhost'].includes(location.hostname);
  const proxify = (url) =>
    useLocalProxy && /^https:\/\/lf-aihub\.(douyinpic|douyinvod)\.com\//.test(url)
      ? `/proxy?url=${encodeURIComponent(url)}`
      : url;

  // Miniapp Canvas V2 provides canvas.createImage(); add shim for browser DOM canvas.
  if (typeof overlayCanvas.createImage !== 'function') {
    overlayCanvas.createImage = () => new Image();
  }

  const urls = [...new Set(Object.values(originalResources))].filter((url) =>
    /\.(webp|png|jpe?g)$/i.test(url),
  );

  const preloadImage = (url) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      const src = proxify(url);
      if (/^https?:/i.test(src)) img.crossOrigin = 'anonymous';
      img.onload = () => {
        imageCache.set(url, img);
        resolve(img);
      };
      img.onerror = () => reject(new Error('Failed to load resource: ' + url));
      img.src = src;
    });

  let cursor = 0;
  const resourcesReady = Promise.all(
    Array.from({ length: 6 }, async () => {
      while (!disposed && cursor < urls.length) {
        const url = urls[cursor++];
        try {
          await preloadImage(url);
        } catch (err) {
          console.warn('[local-host] optional remote preload skipped:', url, err.message);
        }
      }
    }),
  );

  const host = {
    resourcesReady,
    async imageSource(url) {
      await resourcesReady;
      return proxify(url);
    },
    now: () => Date.now(),
    coarse: false,
    pixelRatio: Math.min(2, window.devicePixelRatio || 1),
    media: originalMedia,
    onReady: callbacks.onReady,
    onFailure: callbacks.onFailure,
    onProgress: callbacks.onProgress,
    towerAnchor: () => callbacks.towerAnchor(),
    resource(url) {
      if (url.startsWith('data:') || url.startsWith('blob:')) return url;
      if (url.startsWith('./assets/') || url.startsWith('/proxy')) return url;
      if (url.startsWith('https:') || url.startsWith('http:')) return proxify(url);
      const file = url.split('?')[0].split('/').pop();
      if (modelFactories[file]) {
        if (!modelCache.has(file)) modelCache.set(file, proxify(modelFactories[file]()));
        return modelCache.get(file);
      }
      const mapped = originalResources[file];
      if (!mapped) throw new Error('Original resource not mapped: ' + url);
      return proxify(mapped);
    },
    textureCount: () => textureTasks.length,
    async texturesReady() {
      let waited = 0;
      while (waited < textureTasks.length) {
        const batch = textureTasks.slice(waited);
        waited = textureTasks.length;
        await Promise.all(batch);
      }
    },
    bakedTexture(three, name) {
      const url = originalResources[name];
      if (!url) throw new Error('Original baked texture not mapped: ' + name);
      const texture = new three.Texture();
      texture.flipY = true;
      texture.magFilter = three.LinearFilter;
      texture.minFilter = three.LinearMipmapLinearFilter;
      texture.generateMipmaps = true;
      const loader = new three.TextureLoader();
      loader.setCrossOrigin('anonymous');
      textureTasks.push(
        loader
          .loadAsync(proxify(url))
          .then((loaded) => {
            if (disposed) {
              loaded.dispose();
              return;
            }
            texture.image = loaded.image;
            texture.needsUpdate = true;
            loaded.dispose();
          })
          .catch((err) => {
            console.warn('[local-host] texture load failed:', name, err);
          }),
      );
      return texture;
    },
    createCanvas() {
      return document.createElement('canvas');
    },
    canvasTexture(three, canvas) {
      const texture = new three.CanvasTexture(canvas);
      texture.flipY = true;
      texture.magFilter = three.LinearFilter;
      texture.minFilter = three.LinearMipmapLinearFilter;
      texture.generateMipmaps = true;
      texture.needsUpdate = true;
      return texture;
    },
    applyEnvironmentIntensity(scene) {
      // Matches original-game.ts r160 shim for Scene.environmentIntensity.
      scene.traverse((node) => {
        for (const material of [].concat(node.material || [])) {
          if (!material.isMeshStandardMaterial || material.envMap) continue;
          if (material.userData.originalEnvMapIntensity === undefined) {
            material.userData.originalEnvMapIntensity = material.envMapIntensity;
          }
          material.envMapIntensity =
            material.userData.originalEnvMapIntensity * (scene.environmentIntensity ?? 1);
        }
      });
    },
  };

  // Patch Three.js DefaultLoadingManager to respect host.resource mapping just like original-game.ts
  THREE.DefaultLoadingManager.setURLModifier((url) => host.resource(url));

  const rect = sceneCanvas.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width || 390));
  const height = Math.max(1, Math.round(rect.height || 844));
  const visual = createOriginalVisual(THREE, host, sceneCanvas, overlayCanvas, width, height);

  const tick = (now) => {
    if (!running || disposed) return;
    loopFn?.(now);
    rafId = requestAnimationFrame(tick);
  };

  return {
    reset(engine) {
      visual.reset(engine);
    },
    event(e) {
      visual.event(e);
    },
    advance(dt) {
      visual.advance(dt);
    },
    begin(at) {
      visual.begin(at);
    },
    get clock() {
      return visual.clock;
    },
    get ready() {
      return visual.ready;
    },
    render(dt) {
      if (disposed) return;
      try {
        visual.render(dt);
      } catch (error) {
        console.error('[local-host] render failed', error);
        callbacks.onFailure?.(error);
        this.pause();
      }
    },
    layout(w, h, hud, controls) {
      visual.layout(w, h, hud, controls);
    },
    quality(index) {
      visual.quality(index);
    },
    pause() {
      if (!running) return;
      running = false;
      loopFn = null;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    },
    resume(fn) {
      if (disposed || running) return;
      running = true;
      loopFn = fn;
      rafId = requestAnimationFrame(tick);
    },
    dispose() {
      if (disposed) return;
      this.pause();
      disposed = true;
      visual.dispose();
      modelCache.clear();
      imageCache.clear();
    },
  };
}
