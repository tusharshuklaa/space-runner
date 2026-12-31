import {
  BoxGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  RepeatWrapping,
  type Scene,
  type Texture,
  type TextureLoader,
} from "three";
import configurePixelTexture from "./configure-pixel-texture";
import type { BeamState } from "./create-beam-pool";

interface BeamMeshPool {
  sync: (beams: readonly BeamState[], eventHorizonY: number, ceilingY: number) => void;
  dispose: () => void;
}

const BEAM_COLOR = 0x2f86c9;
const TEXT_COLOR = 0xfff8e8;
// Matches Ship scale (16 logical px = 2.4 world units -> 1 logical px = 0.15 world units).
const LOGICAL_PX_WORLD = 2.4 / 16;
const TILE_SIZE_WORLD = 8 * LOGICAL_PX_WORLD;
const CAP_HEIGHT_WORLD = 4 * LOGICAL_PX_WORLD;
const RAIL_WIDTH_WORLD = LOGICAL_PX_WORLD;

interface SegmentMeshes {
  group: Group;
  body: Mesh<BoxGeometry, MeshBasicMaterial>;
  bodyTex: Texture;
  leftRail: Mesh<BoxGeometry, MeshBasicMaterial>;
  rightRail: Mesh<BoxGeometry, MeshBasicMaterial>;
  cap: Mesh<PlaneGeometry, MeshBasicMaterial>;
  capTex: Texture;
  innerLip: Mesh<PlaneGeometry, MeshBasicMaterial>;
}

interface PooledBeamMeshes {
  root: Group;
  upper: SegmentMeshes;
  lower: SegmentMeshes;
  lastWidth: number;
  lastDepth: number;
  lastGapBottom: number;
  lastGapTop: number;
}

const configureSegmentTex = (tex: Texture, width: number, height: number) => {
  const rx = width / TILE_SIZE_WORLD;
  const ry = height / TILE_SIZE_WORLD;
  tex.repeat.set(rx, ry);
  // Center tiles horizontally so the solid side rails cover symmetric edge cuts.
  tex.offset.set(0.5 - (rx % 1) / 2, 0);
};

const configureCapTex = (tex: Texture, width: number, flipY: boolean) => {
  const rx = width / TILE_SIZE_WORLD;
  tex.repeat.set(rx, flipY ? -1 : 1);
  tex.offset.set(0.5 - (rx % 1) / 2, flipY ? 1 : 0);
};

export default function createBeamMeshPool(
  scene: Scene,
  loader: TextureLoader,
  poolSize: number,
): BeamMeshPool {
  const baseTileTex = configurePixelTexture(loader.load("./dist/assets/images/beam-tile.png"));
  baseTileTex.wrapS = RepeatWrapping;
  baseTileTex.wrapT = RepeatWrapping;

  const baseCapTex = configurePixelTexture(loader.load("./dist/assets/images/gap-cap.png"));
  baseCapTex.wrapS = RepeatWrapping;
  baseCapTex.wrapT = RepeatWrapping;

  const bodyGeo = new BoxGeometry(1, 1, 1);
  const railGeo = new BoxGeometry(1, 1, 1);
  const capGeo = new PlaneGeometry(1, 1);
  const railMat = new MeshBasicMaterial({ color: BEAM_COLOR });
  const innerLipMat = new MeshBasicMaterial({ color: TEXT_COLOR });

  const disposables: (Texture | MeshBasicMaterial)[] = [railMat, innerLipMat];

  const makeSegment = (isUpper: boolean): SegmentMeshes => {
    const group = new Group();
    const bodyTex = baseTileTex.clone();
    bodyTex.needsUpdate = true;
    const bodyMat = new MeshBasicMaterial({ map: bodyTex });
    const body = new Mesh(bodyGeo, bodyMat);
    group.add(body);

    const leftRail = new Mesh(railGeo, railMat);
    const rightRail = new Mesh(railGeo, railMat);
    group.add(leftRail, rightRail);

    const capTex = baseCapTex.clone();
    capTex.needsUpdate = true;
    const capMat = new MeshBasicMaterial({ map: capTex });
    const cap = new Mesh(capGeo, capMat);
    // Face -Z toward the trailing camera.
    cap.rotation.y = Math.PI;
    group.add(cap);

    const innerLip = new Mesh(capGeo, innerLipMat);
    innerLip.rotation.x = isUpper ? Math.PI / 2 : -Math.PI / 2;
    group.add(innerLip);

    disposables.push(bodyTex, bodyMat, capTex, capMat);
    return { group, body, bodyTex, leftRail, rightRail, cap, capTex, innerLip };
  };

  const slots: PooledBeamMeshes[] = Array.from({ length: poolSize }, () => {
    const root = new Group();
    root.visible = false;
    const upper = makeSegment(true);
    const lower = makeSegment(false);
    root.add(upper.group, lower.group);
    scene.add(root);
    return {
      root,
      upper,
      lower,
      lastWidth: -1,
      lastDepth: -1,
      lastGapBottom: -1,
      lastGapTop: -1,
    };
  });

  const updateSegment = (
    seg: SegmentMeshes,
    isUpper: boolean,
    width: number,
    depth: number,
    height: number,
    centerY: number,
  ) => {
    seg.group.visible = height > 0.01;
    if (!seg.group.visible) return;

    seg.group.position.set(0, centerY, 0);
    seg.body.scale.set(width, height, depth);
    configureSegmentTex(seg.bodyTex, width, height);

    const railX = width / 2 - RAIL_WIDTH_WORLD / 2;
    seg.leftRail.position.set(-railX, 0, 0);
    seg.leftRail.scale.set(RAIL_WIDTH_WORLD, height, depth + 0.02);
    seg.rightRail.position.set(railX, 0, 0);
    seg.rightRail.scale.set(RAIL_WIDTH_WORLD, height, depth + 0.02);

    const innerWidth = Math.max(0.01, width - RAIL_WIDTH_WORLD * 2);
    const capH = Math.min(CAP_HEIGHT_WORLD, height);
    const capY = isUpper ? -height / 2 + capH / 2 : height / 2 - capH / 2;
    seg.cap.position.set(0, capY, -(depth / 2 + 0.015));
    seg.cap.scale.set(innerWidth, capH, 1);
    configureCapTex(seg.capTex, innerWidth, isUpper);

    const lipY = isUpper ? -height / 2 - 0.01 : height / 2 + 0.01;
    seg.innerLip.position.set(0, lipY, 0);
    seg.innerLip.scale.set(innerWidth, depth, 1);
  };

  const sync: BeamMeshPool["sync"] = (beams, eventHorizonY, ceilingY) => {
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const beam = beams[i];
      if (!beam?.active) {
        slot.root.visible = false;
        continue;
      }

      slot.root.visible = true;
      slot.root.position.set(0, 0, beam.z);

      if (
        slot.lastWidth !== beam.width ||
        slot.lastDepth !== beam.depth ||
        slot.lastGapBottom !== beam.gapBottom ||
        slot.lastGapTop !== beam.gapTop
      ) {
        const lowerH = Math.max(0, beam.gapBottom - eventHorizonY);
        const upperH = Math.max(0, ceilingY - beam.gapTop);
        updateSegment(
          slot.lower,
          false,
          beam.width,
          beam.depth,
          lowerH,
          eventHorizonY + lowerH / 2,
        );
        updateSegment(slot.upper, true, beam.width, beam.depth, upperH, beam.gapTop + upperH / 2);
        slot.lastWidth = beam.width;
        slot.lastDepth = beam.depth;
        slot.lastGapBottom = beam.gapBottom;
        slot.lastGapTop = beam.gapTop;
      }
    }
  };

  const dispose = () => {
    for (const slot of slots) {
      scene.remove(slot.root);
    }
    for (const item of disposables) {
      item.dispose();
    }
    baseTileTex.dispose();
    baseCapTex.dispose();
    bodyGeo.dispose();
    railGeo.dispose();
    capGeo.dispose();
  };

  return { sync, dispose };
}
