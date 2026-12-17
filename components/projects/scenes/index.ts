import type { SceneKey } from "../data";
import type { SceneDef } from "./types";
import { signalsScene } from "./SignalsScene";
import { speccheckScene } from "./SpecCheckScene";
import { appsecScene } from "./AppSecScene";
import { graphScene } from "./GraphScene";

export const scenes: Record<SceneKey, SceneDef> = {
  signals: signalsScene,
  speccheck: speccheckScene,
  appsec: appsecScene,
  graph: graphScene,
};
