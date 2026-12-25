export type ForcedMode = "3d" | "static" | "reduced";

/** Why the hero shows what it shows. Exposed as `data-reason`. */
export type CoreReason =
  | "waiting"
  | "loading"
  | "animating"
  | "reduced-motion"
  | "forced-static"
  | "data-saver"
  | "low-memory"
  | "few-cores"
  | "no-webgl"
  | "context-lost"
  | "low-fps"
  | "error";

export type FailReason = Extract<
  CoreReason,
  "context-lost" | "low-fps" | "error"
>;

const LOCAL_NAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);
/** Private IPv4 ranges: a phone opening this computer over Wi-Fi. */
const PRIVATE_IP =
  /^(10\.\d{1,3}|192\.168|172\.(1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}$/;

/** This machine or its local network. Never true on the deployed site. */
export function isLocalHost(hostname: string): boolean {
  return LOCAL_NAMES.has(hostname) || PRIVATE_IP.test(hostname);
}

/**
 * Local testing switch: `?core=3d`, `?core=static` or `?core=reduced`.
 * Ignored once deployed (see isLocalHost).
 */
export function getForcedMode(
  location: Pick<Location, "hostname" | "search">,
): ForcedMode | null {
  if (!isLocalHost(location.hostname)) return null;
  const value = new URLSearchParams(location.search).get("core");
  return value === "3d" || value === "static" || value === "reduced"
    ? value
    : null;
}

type DeviceHints = {
  deviceMemory?: number;
  hardwareConcurrency?: number;
  connection?: { saveData?: boolean };
};

/**
 * Data saver on, or hardware too small to be worth a 3D scene. Safari does not
 * report memory or connection: a missing value never counts as weak.
 */
export function getWeakReason({
  deviceMemory,
  hardwareConcurrency,
  connection,
}: DeviceHints): "data-saver" | "low-memory" | "few-cores" | null {
  if (connection?.saveData === true) return "data-saver";
  if (deviceMemory !== undefined && deviceMemory <= 2) return "low-memory";
  if (hardwareConcurrency !== undefined && hardwareConcurrency <= 2) {
    return "few-cores";
  }
  return null;
}

/** True when the browser offers hardware-accelerated WebGL2. */
export function hasFastWebGL(): boolean {
  try {
    const gl = document
      .createElement("canvas")
      .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}
