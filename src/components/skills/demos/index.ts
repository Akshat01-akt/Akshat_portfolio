import type { Demo } from "./engine";
import { aiDemos } from "./ai";
import { backendDemos } from "./backend";
import { coverDemos } from "./covers";
import { lostDemo } from "./lost";
import { toolDemos } from "./tools";

export const demos: Record<string, Demo> = { ...aiDemos, ...backendDemos, ...toolDemos, ...coverDemos, lost: lostDemo };
