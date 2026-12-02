import { loadFont } from "@remotion/google-fonts/Lora";
import { loadVariableFont as loadNotoSans } from "@remotion/google-fonts/NotoSans";
import { loadVariableFont as loadNotoSerifSC } from "@remotion/google-fonts/NotoSerifSC";

export const loadVideoFonts = () => {
  const lora = loadFont("normal", {
    weights: ["400", "500", "600", "700"],
    subsets: ["latin", "vietnamese"],
  });
  const loraItalic = loadFont("italic", {
    weights: ["400", "500", "600"],
    subsets: ["latin", "vietnamese"],
  });
  const notoSerifSC = loadNotoSerifSC("normal", {
    subsets: ["chinese-simplified"],
  });
  const pinyin = loadNotoSans("normal", {
    subsets: ["latin", "latin-ext"],
  });

  return Promise.all([
    lora.waitUntilDone(),
    loraItalic.waitUntilDone(),
    notoSerifSC.waitUntilDone(),
    pinyin.waitUntilDone(),
  ]);
};
