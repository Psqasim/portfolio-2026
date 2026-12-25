export type ForcedMode = "3d" | "static" | "reduced";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * Local testing switch: `?core=3d`, `?core=static` or `?core=reduced`.
 * Ignored on every host except this machine, so it does nothing once deployed.
 */
export function getForcedMode(
  location: Pick<Location, "hostname" | "search">,
): ForcedMode | null {
  if (!LOCAL_HOSTS.has(location.hostname)) return null;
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

/** Data saver on, or hardware too small to be worth a 3D scene. */
export function isWeakDevice(nav: DeviceHints): boolean {
  return (
    nav.connection?.saveData === true ||
    (nav.deviceMemory ?? 8) <= 2 ||
    (nav.hardwareConcurrency ?? 8) <= 2
  );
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
