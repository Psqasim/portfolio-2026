import { yieldToMain } from "@/lib/yieldToMain";

/**
 * The files are already downloaded with this one ("eager"), but nothing in
 * them runs until its import below. That gives each part its own short task:
 * first the three.js core (used by the world), then its renderer.
 */
export async function loadAgentCoreScene() {
  await yieldToMain();
  await import(
    /* webpackMode: "eager" */ "@/components/hero/agentCoreWorld"
  );
  await yieldToMain();
  return import(
    /* webpackMode: "eager" */ "@/components/hero/AgentCoreScene"
  );
}
