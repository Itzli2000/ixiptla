/**
 * Renders the stage cut-outs of the pieces that have a 3D model into
 * public/images/<model>.png (transparent PNG master, ~2400 px long edge).
 *
 *   npx -y -p playwright-core@1.56.1 node scripts/render-pieces/render.mjs [model ...]
 *
 * Needs a Chromium for playwright-core (`npx playwright install chromium`, or set
 * CHROMIUM_PATH). After a render, paste what it prints into MEASURED_BOUNDS
 * (src/utils/homeHelpers.ts) and STAGE_FRAME (src/components/three/modelViews.ts).
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const { chromium } = createRequire(path.join(process.cwd(), "noop.js"))("playwright-core");

/** Start view per piece: the 3D viewer's (src/components/three/modelViews.ts). */
const PIECES = {
  colibri: { azimuth: 180, elevation: 26 },
  sedente: { azimuth: 45, elevation: 6 },
  yax: { azimuth: 45, elevation: 6 },
  mictlan: { azimuth: 30, elevation: 6 },
};
const STUDIO = { exposure: 0.8, environment: 0.25, key: 2.4, rake: 1.0, fill: 0.3, bounce: 0.5 };
/** Canvas height; the piece covers ~65% of it, so the 2400 px output is downsampled. */
const RENDER_HEIGHT = 4400;
const LONG_EDGE = 2400;
/** Transparent margin on every side, as a share of the piece's height. */
const MARGIN = 0.02;

const TYPES = { ".js": "text/javascript", ".html": "text/html", ".glb": "model/gltf-binary", ".wasm": "application/wasm" };
const server = http
  .createServer((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    const file = path.join(ROOT, url === "/" ? "scripts/render-pieces/render.html" : url);
    fs.readFile(file, (error, data) => {
      if (error) return res.writeHead(404).end();
      res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(data);
    });
  })
  .listen(0);

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ["--use-angle=metal", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage();
page.on("pageerror", (error) => console.error(error));
await page.goto(`http://localhost:${server.address().port}/`);
await page.waitForFunction(() => window.ready);

const models = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PIECES);
for (const model of models) {
  const dataUrl = await page.evaluate((options) => window.render(options), {
    model,
    ...PIECES[model],
    height: RENDER_HEIGHT,
    aspect: 1.4,
    studio: STUDIO,
  });
  const raw = Buffer.from(dataUrl.split(",")[1], "base64");

  // Crop to the opaque pixels plus the margin, then scale the long edge to LONG_EDGE.
  const { data, info } = await sharp(raw).raw().toBuffer({ resolveWithObject: true });
  let [x0, y0, x1, y1] = [info.width, info.height, -1, -1];
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3] > 0) {
        x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
      }
  // Piece position in the viewer's canvas, for STAGE_FRAME in modelViews.ts (alpha > 16).
  let [top, bottom] = [info.height, -1];
  for (let i = 3; i < data.length; i += 4)
    if (data[i] > 16) {
      const y = Math.floor((i - 3) / 4 / info.width);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  const frame = { top: +(top / info.height).toFixed(3), bottom: +((info.height - 1 - bottom) / info.height).toFixed(3) };
  if (x0 === 0 || y0 === 0 || x1 === info.width - 1 || y1 === info.height - 1) throw new Error(`${model} touches the frame`);
  const margin = Math.round(MARGIN * (y1 - y0 + 1));
  const width = x1 - x0 + 1 + 2 * margin;
  const height = y1 - y0 + 1 + 2 * margin;
  const scale = LONG_EDGE / Math.max(width, height);
  const out = path.join(ROOT, "public/images", `${model}.png`);
  await sharp(raw)
    .extract({ left: x0 - margin, top: y0 - margin, width, height })
    .resize(Math.round(width * scale), Math.round(height * scale), { kernel: "lanczos3" })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(out);

  // Bounds for MEASURED_BOUNDS (alpha > 16, like the other entries).
  const final = await sharp(out).raw().toBuffer({ resolveWithObject: true });
  const b = [final.info.width, final.info.height, -1, -1];
  for (let y = 0; y < final.info.height; y++)
    for (let x = 0; x < final.info.width; x++)
      if (final.data[(y * final.info.width + x) * 4 + 3] > 16) {
        b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x + 1); b[3] = Math.max(b[3], y + 1);
      }
  console.log(`${model}: ${JSON.stringify(frame)}`);
  console.log(`'${model}.png': { width: ${final.info.width}, height: ${final.info.height}, x0: ${b[0]}, y0: ${b[1]}, x1: ${b[2]}, y1: ${b[3]} },`);
}

await browser.close();
server.close();
