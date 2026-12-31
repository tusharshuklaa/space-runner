import type { PerspectiveCamera } from "three";
import SIMULATION_CONFIG from "./simulation-config";

export default function frameCorridor(camera: PerspectiveCamera, aspect: number) {
  const { corridorHeight, eventHorizonY } = SIMULATION_CONFIG;
  // Sits low so the whole Black Hole fits under the Corridor.
  const middle = eventHorizonY + corridorHeight / 2 - 0.85;
  const height = corridorHeight + 4.5;
  const distance = height / (2 * Math.tan((camera.fov * Math.PI) / 360));
  const yaw = Math.atan(1.25 / aspect);
  const pitch = Math.PI / 24;
  const horizontal = distance * Math.cos(pitch);
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  camera.position.set(
    -horizontal * Math.cos(yaw),
    middle + distance * Math.sin(pitch),
    -horizontal * Math.sin(yaw),
  );
  camera.lookAt(0, middle, 0);
  camera.translateX(height * aspect * 0.27);
  camera.updateMatrixWorld();
  return height;
}
