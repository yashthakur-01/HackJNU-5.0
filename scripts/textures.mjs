// Preserve the original PNGs as masters for the artists. The WebGL loaders,
// CSS sprites and Next images share the same optimized public URLs.
import sharp from "sharp";
import { mkdir, readdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";

const script = await stat(new URL(import.meta.url));
const root = "public";
const folders = ["", "backgrounds", "theme-pannel", "prizes"];
const widths = {
  "hackjnu-logo-transparent.png": 200,
  "traveler.png": 550,
  "guide-walk.png": 960,
  "guide-poses.png": 1152,
  "desert-encounters.png": 960,
};
for (const folder of folders) {
  for (const name of await readdir(join(root, folder))) {
    if (!name.endsWith(".png") || name.endsWith("-cursor.png") || name === "guide.png") continue;
    const src = join(root, folder, name);
    const dest = join(root, "textures", folder, name.replace(/\.png$/, ".webp"));
    const width = folder === "prizes" ? 900 : folder === "theme-pannel" ? 1000 : widths[name];
    async function encode(path, size, quality) {
      const current = await stat(path).catch(() => null);
      if (current && current.mtimeMs >= Math.max((await stat(src)).mtimeMs, script.mtimeMs)) return;
      await mkdir(dirname(path), {recursive:true});
      const image = sharp(src);
      if (size) image.resize({width:size, withoutEnlargement:true});
      await image.webp({quality, alphaQuality:95, effort:4}).toFile(path);
    }
    await encode(dest, width, 87);
    if (folder === "backgrounds" || name.startsWith("intro-")) {
      await encode(dest.replace(".webp", "-small.webp"), 900, 79);
    }
  }
}
