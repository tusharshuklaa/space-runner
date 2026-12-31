import { expect, test } from "bun:test";
import { PerspectiveCamera, Vector3 } from "three";
import frameCorridor from "../frame-corridor";
import config from "../simulation-config";

test("flight reads left to right with depth and at least a second of warning", () => {
  for (const aspect of [0.45, 1, 2, 3]) {
    const camera = new PerspectiveCamera(38);
    frameCorridor(camera, aspect);
    const project = (height: number, ahead = 0) => new Vector3(0, height, ahead).project(camera);
    const ship = project(config.shipStartY);
    const ahead = project(config.shipStartY, config.stages[config.stages.length - 1].forwardSpeed);
    expect(ship.x).toBeCloseTo(-0.54, 1);
    expect(ahead.x).toBeGreaterThan(ship.x + 0.4);
    expect(ahead.x).toBeLessThan(1);
    expect(ahead.z).toBeGreaterThan(ship.z);
    expect(project(config.ceilingY).y).toBeLessThan(0.9);
    expect(project(config.eventHorizonY).y).toBeGreaterThan(-0.9);
  }
});
