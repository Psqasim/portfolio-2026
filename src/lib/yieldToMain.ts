type YieldingScheduler = { yield?: () => Promise<void> };

/** Ends the current task, so the browser can handle input and paint first. */
export function yieldToMain(): Promise<void> {
  const { scheduler } = globalThis as { scheduler?: YieldingScheduler };
  if (scheduler?.yield) return scheduler.yield();
  return new Promise((resolve) => setTimeout(resolve, 0));
}
