export interface SimulationConfig {
  readonly corridorWidth: number;
  readonly corridorHeight: number;
  readonly eventHorizonY: number;
  readonly ceilingY: number;
  readonly shipStartY: number;
  readonly shipRadius: number;
  readonly forwardSpeed: number;
  readonly gravity: number;
  readonly boostVelocity: number;
  readonly boostDurationMs: number;
  readonly boostReducedDurationMs: number;
  readonly eventHorizonDeathMs: number;
  readonly crashDeathMs: number;
  readonly reducedDeathMs: number;
  readonly skipDeathFromMs: number;
}

const SIMULATION_CONFIG: SimulationConfig = {
  corridorWidth: 10,
  corridorHeight: 12,
  eventHorizonY: 0,
  ceilingY: 12,
  shipStartY: 4.5,
  shipRadius: 0.55,
  forwardSpeed: 14,
  gravity: -24,
  boostVelocity: 9.5,
  boostDurationMs: 180,
  boostReducedDurationMs: 100,
  eventHorizonDeathMs: 280,
  crashDeathMs: 600,
  reducedDeathMs: 190,
  skipDeathFromMs: 190,
};

export default SIMULATION_CONFIG;
