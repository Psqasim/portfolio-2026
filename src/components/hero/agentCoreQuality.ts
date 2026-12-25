/** Frames per measurement, about 1.5 s at 30 fps. */
const SAMPLE_FRAMES = 45;
const WARM_UP_FRAMES = 10;
/**
 * Below 30 on purpose: iPhones in Low Power Mode, and other battery savers, cap
 * animation at 30 fps. That is a limit, not a slow device.
 */
const LOW_FPS = 25;
const UNUSABLE_FPS = 15;
/** One long frame is a hitch (scrolling, a dialog), so it counts only this much. */
const MAX_FRAME_SECONDS = 0.25;
const PAUSE_SECONDS = 1;
/** Slow measurements in a row before acting. */
const LOWER_AFTER = 2;
const GIVE_UP_AFTER = 4;
export const LOWEST_QUALITY = 3;

export type QualityChange = "none" | "lower" | "give-up";

/**
 * Decides from frame times when to lower the quality, and when the device is so
 * slow at the lowest quality that the static version is the better choice.
 */
export function createQualityMonitor() {
  let frames = 0;
  let seconds = 0;
  let slowInARow = 0;
  let quality = 0;

  return {
    get quality() {
      return quality;
    },
    sample(delta: number): QualityChange {
      // A very long gap means the scene was paused, not that it was slow.
      if (delta > PAUSE_SECONDS) {
        frames = 0;
        seconds = 0;
        return "none";
      }
      frames += 1;
      if (frames <= WARM_UP_FRAMES) return "none"; // shaders compile here
      seconds += Math.min(delta, MAX_FRAME_SECONDS);
      if (frames < WARM_UP_FRAMES + SAMPLE_FRAMES) return "none";

      const fps = SAMPLE_FRAMES / seconds;
      frames = 0;
      seconds = 0;
      const lowest = quality === LOWEST_QUALITY;
      slowInARow = fps < (lowest ? UNUSABLE_FPS : LOW_FPS) ? slowInARow + 1 : 0;

      if (!lowest && slowInARow >= LOWER_AFTER) {
        slowInARow = 0;
        quality += 1;
        return "lower";
      }
      return lowest && slowInARow >= GIVE_UP_AFTER ? "give-up" : "none";
    },
  };
}
