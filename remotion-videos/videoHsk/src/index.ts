// This is your entry file. Register the compositions defined in Root.tsx.

import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";
import { loadFont } from "@remotion/google-fonts/Lora";
import { loadVariableFont } from "@remotion/google-fonts/NotoSerifSC";

const lora = loadFont("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin", "vietnamese"],
});
const loraItalic = loadFont("italic", {
  weights: ["400", "500", "600"],
  subsets: ["latin", "vietnamese"],
});
const notoSerifSC = loadVariableFont("normal", {
  subsets: ["chinese-simplified"],
});

void Promise.all([
  lora.waitUntilDone(),
  loraItalic.waitUntilDone(),
  notoSerifSC.waitUntilDone(),
]);

registerRoot(RemotionRoot);
