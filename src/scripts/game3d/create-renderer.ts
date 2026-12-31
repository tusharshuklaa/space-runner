import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  Sprite,
  SpriteMaterial,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from "three";
import computeCameraShake from "./compute-camera-shake";
import configurePixelTexture from "./configure-pixel-texture";
import createBeamMeshPool from "./create-beam-mesh-pool";
import createDebrisDisintegratePool from "./create-debris-disintegrate-pool";
import createDebrisHitFlash, { type DebrisHitFlashHandler } from "./create-debris-hit-flash";
import createDebrisMeshPool from "./create-debris-mesh-pool";
import createFrameClock from "./create-frame-clock";
import createProjectileMeshPool from "./create-projectile-mesh-pool";
import type {
  BeamClearEvent,
  DeathCause,
  DebrisDestroyedEvent,
  Simulation,
  SimulationState,
} from "./create-simulation";
import createStarfield from "./create-starfield";
import SIMULATION_CONFIG from "./simulation-config";

type FrameUpdater = (state: Readonly<SimulationState>, dtSeconds: number) => void;
type BeamClearHandler = (event: BeamClearEvent, screenPos: { x: number; y: number }) => void;
type DebrisDestroyedHandler = (
  event: DebrisDestroyedEvent,
  screenPos: { x: number; y: number },
) => void;

interface GameRenderer {
  scene: Scene;
  camera: PerspectiveCamera;
  start: () => void;
  stop: () => void;
  resetClock: () => void;
  resize: () => void;
  dispose: () => void;
  setOnDeath: (handler: (cause: DeathCause) => void) => void;
  setOnBeamClear: (handler: BeamClearHandler) => void;
  setOnDebrisDestroyed: (handler: DebrisDestroyedHandler) => void;
  queueBeamClear: (event: BeamClearEvent) => void;
  queueDebrisDestroyed: (event: DebrisDestroyedEvent) => void;
  setDebrisHitFlashHandler: (handler: DebrisHitFlashHandler | null) => void;
  triggerCameraShake: (amplitudePx: number, durationMs?: number, delayMs?: number) => void;
  registerUpdater: (updater: FrameUpdater) => () => void;
}

const VOID_COLOR = 0x07060f;
const PANEL_COLOR = 0x32246a;
const MAX_FRAME_DT_SECONDS = 0.1;

const CAMERA_OFFSET_Y = 12;
const CAMERA_OFFSET_Z = 15;
const CAMERA_LOOK_Y = 5.2;
const CAMERA_LOOK_Z = 1;
const CAMERA_TO_SHIP_DISTANCE = Math.hypot(CAMERA_OFFSET_Z, CAMERA_OFFSET_Y);

const SHIP_FRAMES = 3;
const PUFF_FRAMES = 3;
const VORTEX_FRAMES = 6;
const DEBRIS_FRAMES = 4;
const DEBRIS_FRAME_MS = 125;
const DEBRIS_VISUAL_SCALE = SIMULATION_CONFIG.debrisRadius * 3.6;
const SHIP_SCALE = 2.4;
const BOOST_TILT_RAD = (12 * Math.PI) / 180;
const RAIL_STEP_Z = 4;
const RAIL_SEGMENTS = 28;

// Exact 8-step curve from dist/styles/motion.css (--ease-in-steps).
const EASE_IN_STEPS = [0, 0.006, 0.026, 0.064, 0.124, 0.214, 0.35, 0.565];

const sampleEaseInSteps = (t: number): number => {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped >= 1) return 1;
  return EASE_IN_STEPS[Math.floor(clamped * EASE_IN_STEPS.length)];
};

// Approximates cubic-bezier(0.2, 0.8, 0.2, 1) cleanly without allocations.
const sampleEaseOut = (t: number): number => {
  const u = Math.max(0, Math.min(1, t));
  return 1 - (1 - u) ** 3;
};

const stepValue = (t: number, steps: number): number =>
  Math.min(1, Math.floor(Math.max(0, Math.min(1, t)) * steps) / steps);

const logicalPixelSize = (height: number): number => Math.max(1, Math.ceil((height * 0.05) / 16));

const createCorridorRails = (halfWidth: number, y: number): LineSegments => {
  const verts: number[] = [];
  for (let i = 0; i < RAIL_SEGMENTS; i++) {
    const z0 = (i - 2) * RAIL_STEP_Z;
    const z1 = z0 + 1.5;
    verts.push(-halfWidth, y, z0, -halfWidth, y, z1);
    verts.push(halfWidth, y, z0, halfWidth, y, z1);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(verts, 3));
  const material = new LineBasicMaterial({ color: PANEL_COLOR });
  const lines = new LineSegments(geometry, material);
  lines.frustumCulled = false;
  return lines;
};

export default function createRenderer(
  canvas: HTMLCanvasElement,
  container: HTMLElement,
  simulation: Simulation,
): GameRenderer {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(new Color(VOID_COLOR), 1);

  const scene = new Scene();
  scene.background = new Color(VOID_COLOR);

  // Perspective camera behind & above the Ship, pitched ~23° downward, dollying along +Z.
  const camera = new PerspectiveCamera(60, 1, 0.1, 200);
  const loader = new TextureLoader();

  const shipTex = configurePixelTexture(loader.load("./dist/assets/images/ship.png"), SHIP_FRAMES);
  const puffTex = configurePixelTexture(
    loader.load("./dist/assets/images/thruster-puff.png"),
    PUFF_FRAMES,
  );
  const vortexTex = configurePixelTexture(
    loader.load("./dist/assets/images/black-hole-vortex.png"),
    VORTEX_FRAMES,
  );
  const rimTex = configurePixelTexture(loader.load("./dist/assets/images/event-horizon-rim.png"));
  rimTex.wrapS = RepeatWrapping;
  const rimWidth = SIMULATION_CONFIG.corridorWidth * 1.6;
  rimTex.repeat.set(rimWidth / 1.2, 1);

  const shipMat = new SpriteMaterial({ map: shipTex, transparent: true, depthWrite: false });
  const ship = new Sprite(shipMat);
  ship.scale.set(SHIP_SCALE, SHIP_SCALE, 1);
  scene.add(ship);

  const puffMat = new SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false });
  const puff = new Sprite(puffMat);
  // Child of Ship: top-centre sits at hull underside (~13/16 down from center).
  puff.position.set(0, -13 / 16, -0.01);
  puff.visible = false;
  ship.add(puff);

  const vortexGeo = new PlaneGeometry(18, 9);
  const vortexMat = new MeshBasicMaterial({ map: vortexTex, transparent: true, depthWrite: false });
  const vortex = new Mesh(vortexGeo, vortexMat);
  vortex.rotation.x = -Math.PI / 2;
  vortex.position.set(0, SIMULATION_CONFIG.eventHorizonY - 0.12, 2);
  scene.add(vortex);

  const rimGeo = new PlaneGeometry(rimWidth, 0.45);
  const rimMat = new MeshBasicMaterial({ map: rimTex, transparent: true, depthWrite: false });
  const rim = new Mesh(rimGeo, rimMat);
  rim.rotation.x = -Math.PI / 2;
  rim.position.set(0, SIMULATION_CONFIG.eventHorizonY, 0);
  scene.add(rim);

  const rails = createCorridorRails(
    SIMULATION_CONFIG.corridorWidth / 2,
    SIMULATION_CONFIG.eventHorizonY + 0.02,
  );
  scene.add(rails);

  const starfield = createStarfield(
    container.clientWidth || 800,
    container.clientHeight || 800,
    logicalPixelSize(container.clientHeight || 800),
  );
  scene.add(starfield.points);

  const beamMeshPool = createBeamMeshPool(scene, loader, SIMULATION_CONFIG.beamPoolSize);
  const debrisMeshPool = createDebrisMeshPool(scene, loader, SIMULATION_CONFIG.debrisPoolSize);
  const projectileMeshPool = createProjectileMeshPool(scene, SIMULATION_CONFIG.projectilePoolSize);
  const debrisHitFlash = createDebrisHitFlash(scene, debrisMeshPool.baseTexture);
  const debrisDisintegratePool = createDebrisDisintegratePool(scene, loader);
  const projScratch = new Vector3();

  const updaters = new Set<FrameUpdater>();
  const frameClock = createFrameClock(MAX_FRAME_DT_SECONDS);
  const queuedBeamClears: BeamClearEvent[] = [];
  const queuedDebrisDestroyed: DebrisDestroyedEvent[] = [];
  let onDeath: ((cause: DeathCause) => void) | null = null;
  let onBeamClear: BeamClearHandler | null = null;
  let onDebrisDestroyed: DebrisDestroyedHandler | null = null;
  let debrisHitFlashHandler: DebrisHitFlashHandler | null = null;
  let lastPhase = simulation.getState().phase;
  let shakeAmplitudePx = 0;
  let shakeDurationMs = 0;
  let shakeDelayMs = 0;
  let shakeElapsedMs = 0;
  let rafId = 0;
  let ambientMs = 0;
  let disposed = false;

  const reducedMotionQuery = matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reducedMotionQuery.matches;
  simulation.setReducedMotion(reducedMotion);

  const handleReducedMotion = (e: MediaQueryListEvent) => {
    reducedMotion = e.matches;
    simulation.setReducedMotion(reducedMotion);
  };
  reducedMotionQuery.addEventListener("change", handleReducedMotion);

  const resize = () => {
    if (disposed) return;
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Pass updateStyle=false so no inline style attributes are written (respects CSP).
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    starfield.resize(width, height, logicalPixelSize(height));
  };

  window.addEventListener("resize", resize);
  const handleContextLost = (e: Event) => {
    e.preventDefault();
    stop();
  };
  canvas.addEventListener("webglcontextlost", handleContextLost);
  resize();

  const applyDeathVisuals = (state: Readonly<SimulationState>) => {
    const { ship: shipState, deathElapsedMs: t } = state;
    if (state.deathCause === "crash") {
      // Hit frame (frame 2): solid text silhouette per asset-contract.md.
      shipTex.offset.x = 2 / SHIP_FRAMES;
    }
    if (reducedMotion) {
      ship.position.set(shipState.x, shipState.y, shipState.z);
      shipMat.opacity = t < 70 ? 1 : 1 - stepValue((t - 70) / 120, 3);
      return;
    }

    const pullStartMs = state.deathCause === "crash" ? 190 : 0;
    const pullDurationMs = state.deathCause === "crash" ? 290 : 160;
    const swallowStartMs = pullStartMs + pullDurationMs;
    const swallowDurationMs = 120;
    const targetY = SIMULATION_CONFIG.eventHorizonY;

    if (t < pullStartMs) {
      ship.position.set(shipState.x, state.deathStartY, shipState.z);
      return;
    }

    if (t < swallowStartMs) {
      const p = sampleEaseInSteps((t - pullStartMs) / pullDurationMs);
      ship.position.set(
        shipState.x,
        state.deathStartY + (targetY - state.deathStartY) * p,
        shipState.z,
      );
      ship.scale.set(SHIP_SCALE * (1 - 0.5 * p), SHIP_SCALE * (1 + 0.75 * p), 1);
      return;
    }

    const sp = stepValue((t - swallowStartMs) / swallowDurationMs, 3);
    ship.position.set(shipState.x, targetY, shipState.z);
    ship.scale.set(SHIP_SCALE * 0.5 * (1 - sp), SHIP_SCALE * 1.75 * (1 - sp), 1);

    // Black Hole pulse: 1 -> 1.15 -> 1 in steps(2) per half.
    const half = (t - swallowStartMs) / (swallowDurationMs / 2);
    const pulse = half < 1 ? 1 + 0.15 * stepValue(half, 2) : 1.15 - 0.15 * stepValue(half - 1, 2);
    vortex.scale.set(pulse, pulse, 1);
  };

  const applyBoostVisuals = (boostElapsedMs: number) => {
    puff.visible = true;
    if (reducedMotion) {
      puffTex.offset.x = 0;
      puff.position.y = -13 / 16;
      return;
    }
    const tilt =
      boostElapsedMs < 60
        ? BOOST_TILT_RAD * sampleEaseOut(boostElapsedMs / 60)
        : BOOST_TILT_RAD * (1 - sampleEaseOut((boostElapsedMs - 60) / 120));
    shipMat.rotation = tilt;
    const puffFrame = Math.min(PUFF_FRAMES - 1, Math.floor(boostElapsedMs / 60));
    puffTex.offset.x = puffFrame / PUFF_FRAMES;
    puff.position.y = -13 / 16 - (4 / 16) * stepValue(boostElapsedMs / 180, 4);
  };

  const applyShipVisuals = (state: Readonly<SimulationState>) => {
    const { phase, ship: shipState } = state;

    // Reset baseline before applying phase-specific animation state.
    ship.visible = phase !== "gameover";
    shipMat.opacity = 1;
    shipMat.rotation = 0;
    ship.scale.set(SHIP_SCALE, SHIP_SCALE, 1);
    puff.visible = false;
    vortex.scale.set(1, 1, 1);

    if (phase === "gameover") return;

    // Idle A/B frame loop (2 x 250ms); reduced motion holds frame 0.
    const idleFrame = reducedMotion ? 0 : Math.floor(ambientMs / 250) % 2;
    shipTex.offset.x = idleFrame / SHIP_FRAMES;

    if (phase === "dying") {
      applyDeathVisuals(state);
      return;
    }

    ship.position.set(shipState.x, shipState.y, shipState.z);
    if (state.boostActive) {
      applyBoostVisuals(state.boostElapsedMs);
    }
  };

  const logicalPxToWorldY = (heightPx: number): number => {
    const visibleHeight = 2 * CAMERA_TO_SHIP_DISTANCE * Math.tan((camera.fov * Math.PI) / 360);
    return (visibleHeight / Math.max(1, heightPx)) * logicalPixelSize(heightPx);
  };

  const updateCamera = (state: Readonly<SimulationState>) => {
    const { z } = state.ship;
    const crashShakePx =
      state.phase === "dying" && state.deathCause === "crash"
        ? computeCameraShake(state.deathElapsedMs - 70, 120, 2, reducedMotion)
        : 0;
    const hitShakePx =
      shakeDurationMs > 0
        ? computeCameraShake(
            shakeElapsedMs - shakeDelayMs,
            shakeDurationMs,
            shakeAmplitudePx,
            reducedMotion,
          )
        : 0;
    const shakeWorldY =
      (crashShakePx + hitShakePx) * logicalPxToWorldY(container.clientHeight || 800);

    camera.position.set(0, CAMERA_OFFSET_Y + shakeWorldY, z - CAMERA_OFFSET_Z);
    camera.lookAt(0, CAMERA_LOOK_Y + shakeWorldY, z + CAMERA_LOOK_Z);
    camera.updateMatrixWorld();
  };

  const renderFrame = (state: Readonly<SimulationState>) => {
    const { z } = state.ship;
    const vortexFrame = reducedMotion ? 0 : Math.floor(ambientMs / 125) % VORTEX_FRAMES;
    vortexTex.offset.x = vortexFrame / VORTEX_FRAMES;
    vortex.position.z = z + 2;
    rim.position.z = z;
    rails.position.z = Math.floor(z / RAIL_STEP_Z) * RAIL_STEP_Z;
    starfield.points.position.set(0, 0, z - CAMERA_OFFSET_Z);

    beamMeshPool.sync(state.beams, SIMULATION_CONFIG.eventHorizonY, SIMULATION_CONFIG.ceilingY);
    debrisMeshPool.sync(state.debris, ambientMs, reducedMotion);
    projectileMeshPool.sync(state.projectiles);
    applyShipVisuals(state);

    renderer.render(scene, camera);
  };

  const projectPointToContainer = (x: number, y: number, z: number) => {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    projScratch.set(x, y, z).project(camera);
    return {
      x: (projScratch.x * 0.5 + 0.5) * width,
      y: (-projScratch.y * 0.5 + 0.5) * height,
    };
  };

  const triggerCameraShake = (amplitudePx: number, durationMs = 120, delayMs = 0) => {
    if (reducedMotion || amplitudePx === 0 || durationMs <= 0) return;
    shakeAmplitudePx = amplitudePx;
    shakeDurationMs = durationMs;
    shakeDelayMs = Math.max(0, delayMs);
    shakeElapsedMs = 0;
  };

  const flushStepEvents = (state: Readonly<SimulationState>) => {
    if (queuedDebrisDestroyed.length > 0) {
      const frame = reducedMotion ? 0 : Math.floor(ambientMs / DEBRIS_FRAME_MS) % DEBRIS_FRAMES;
      for (const event of queuedDebrisDestroyed) {
        const flashEvent = {
          id: event.id,
          x: event.x,
          y: event.y,
          z: event.z,
          frame,
          scale: DEBRIS_VISUAL_SCALE,
          reducedMotion,
          texture: debrisMeshPool.baseTexture,
        };
        if (!debrisHitFlashHandler || debrisHitFlashHandler(flashEvent) === false) {
          debrisHitFlash.trigger(flashEvent);
        }
        triggerCameraShake(1, 120, 70);
        debrisDisintegratePool.trigger(
          event.x,
          event.y,
          event.z,
          DEBRIS_VISUAL_SCALE,
          reducedMotion,
        );
        onDebrisDestroyed?.(event, projectPointToContainer(event.x, event.y, event.z));
      }
      queuedDebrisDestroyed.length = 0;
    }

    if (queuedBeamClears.length > 0) {
      for (const event of queuedBeamClears) {
        onBeamClear?.(event, projectPointToContainer(state.ship.x, state.ship.y, state.ship.z));
      }
      queuedBeamClears.length = 0;
    }
  };

  const tick = (nowMs: number) => {
    if (disposed) return;
    rafId = requestAnimationFrame(tick);

    const preState = simulation.getState();
    if (preState.paused) {
      frameClock.reset();
      updateCamera(preState);
      renderFrame(preState);
      return;
    }

    const dtSeconds = frameClock.tick(nowMs);
    const dtMs = dtSeconds * 1000;
    ambientMs += dtMs;

    if (shakeDurationMs > 0) {
      shakeElapsedMs += dtMs;
      if (shakeElapsedMs >= shakeDelayMs + shakeDurationMs) {
        shakeDurationMs = 0;
        shakeDelayMs = 0;
        shakeAmplitudePx = 0;
      }
    }

    if (lastPhase !== "playing" && preState.phase === "playing") {
      debrisHitFlash.clear();
      debrisDisintegratePool.clear();
      queuedBeamClears.length = 0;
      queuedDebrisDestroyed.length = 0;
    }

    // Advance active VFX before step() so newly triggered frame-0 flashes render unchanged.
    debrisHitFlash.update(dtMs);
    debrisDisintegratePool.update(dtMs);
    for (const update of updaters) {
      update(preState, dtSeconds);
    }

    simulation.step(dtSeconds);
    const state = simulation.getState();
    if (lastPhase !== "dying" && state.phase === "dying" && state.deathCause) {
      onDeath?.(state.deathCause);
    }
    lastPhase = state.phase;

    updateCamera(state);
    // Fire hit-flash / disintegrate / shake / pop triggers before rendering so destroyed Debris leaves no blank frame.
    flushStepEvents(state);
    renderFrame(state);
  };

  const resetClock = () => {
    frameClock.reset();
  };

  const start = () => {
    if (disposed || rafId !== 0) return;
    frameClock.reset();
    rafId = requestAnimationFrame(tick);
  };

  const stop = () => {
    if (rafId !== 0) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const dispose = () => {
    disposed = true;
    stop();
    window.removeEventListener("resize", resize);
    reducedMotionQuery.removeEventListener("change", handleReducedMotion);
    canvas.removeEventListener("webglcontextlost", handleContextLost);
    shipTex.dispose();
    puffTex.dispose();
    vortexTex.dispose();
    rimTex.dispose();
    shipMat.dispose();
    puffMat.dispose();
    vortexGeo.dispose();
    vortexMat.dispose();
    rimGeo.dispose();
    rimMat.dispose();
    rails.geometry.dispose();
    (rails.material as LineBasicMaterial).dispose();
    beamMeshPool.dispose();
    debrisHitFlash.dispose();
    debrisDisintegratePool.dispose();
    debrisMeshPool.dispose();
    projectileMeshPool.dispose();
    starfield.dispose();
    renderer.dispose();
  };

  return {
    scene,
    camera,
    start,
    stop,
    resetClock,
    resize,
    dispose,
    setOnDeath: (handler) => {
      onDeath = handler;
    },
    setOnBeamClear: (handler) => {
      onBeamClear = handler;
    },
    setOnDebrisDestroyed: (handler) => {
      onDebrisDestroyed = handler;
    },
    queueBeamClear: (event) => {
      queuedBeamClears.push(event);
    },
    queueDebrisDestroyed: (event) => {
      queuedDebrisDestroyed.push(event);
    },
    setDebrisHitFlashHandler: (handler) => {
      debrisHitFlashHandler = handler;
    },
    triggerCameraShake,
    registerUpdater: (updater) => {
      updaters.add(updater);
      return () => {
        updaters.delete(updater);
      };
    },
  };
}
