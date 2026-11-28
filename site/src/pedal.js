// The pedal's blocks, models and knob names, read at build time from the app's own source,
// so the demo on the home page lists exactly what the app edits.
import dart from "../../lib/src/presets/block_models.dart?raw";
import fx from "../../assets/blocks/fx.svg?raw";
import amp from "../../assets/blocks/amp.svg?raw";
import mod from "../../assets/blocks/mod.svg?raw";
import dly from "../../assets/blocks/dly.svg?raw";
import rev from "../../assets/blocks/rev.svg?raw";
import cab from "../../assets/blocks/cab.svg?raw";

const ICONS = { FX: fx, AMP: amp, MOD: mod, DLY: dly, REV: rev, CAB: cab };
// The app's block colors (lib/src/ui/visuals.dart), so a block looks like it does on screen.
export const colors = { FX: "#f44336", AMP: "#e91e63", MOD: "#9c27b0", DLY: "#673ab7", REV: "#3f51b5", CAB: "#2196f3" };

function parse(source) {
  const blocks = {};
  const parts = source.split(/'([A-Z]+)': <\(String, List<String>\)>\[/).slice(1);
  for (let i = 0; i < parts.length; i += 2) {
    const models = [...parts[i + 1].matchAll(/\(\s*'([^']+)',\s*<String>\[([^\]]*)\]/g)].map(([, name, knobs]) => ({
      name,
      knobs: [...knobs.matchAll(/'([^']+)'/g)].map((k) => k[1]),
    }));
    blocks[parts[i]] = models;
  }
  return blocks;
}

export const models = parse(dart);
// The chain as the pedal's screen shows it (blockNames in preset_backup.dart).
export const chain = ["FX", "AMP", "MOD", "DLY", "REV", "CAB"];
for (const block of chain) {
  if (!models[block]?.length || models[block].some((m) => !m.knobs.length)) throw new Error(`no models for ${block}`);
}
export const icon = (block) => ICONS[block].replace(/(stroke|fill)="#000"/g, '$1="currentColor"');
