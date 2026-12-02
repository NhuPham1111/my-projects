// This is your entry file. Register the compositions defined in Root.tsx.

import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";
import { loadVideoFonts } from "./fonts/loadVideoFonts";

void loadVideoFonts();
registerRoot(RemotionRoot);
