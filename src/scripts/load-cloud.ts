import type connectCloud from "./cloud/connect-cloud";
import { firebaseConfig } from "./firebase-config";

let cloud: Promise<ReturnType<typeof connectCloud> | null> | undefined;

// The only runtime import of connect-cloud, so Firebase code loads only when configured.
export default function loadCloud(config = firebaseConfig) {
  cloud ??= config.projectId
    ? import("./cloud/connect-cloud")
        .then((module) => module.default(config))
        .catch((error) => {
          // Not cached, so a later call tries again.
          cloud = undefined;
          throw error;
        })
    : Promise.resolve(null);
  return cloud;
}
