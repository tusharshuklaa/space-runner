import { BUDGETS } from "./budgets.js";
import { budgetVerdict } from "./budget-verdict.js";

const MOBILE_PROXY_FACTOR = 4; // Chrome DevTools 4x CPU preset

// shortcut: ×4 desktop-median proxy, no GPU/putImageData cost, upgrade: real throttled-device measurement.
export function mobileProxy(medianMsPerStep) {
  return {
    status: "not-measured",
    label: "proxy",
    factor: MOBILE_PROXY_FACTOR,
    proxyMs: medianMsPerStep * MOBILE_PROXY_FACTOR,
    verdict: budgetVerdict(medianMsPerStep * MOBILE_PROXY_FACTOR, BUDGETS.substep120Ms),
  };
}
