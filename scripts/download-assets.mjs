import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const assets = [
  // Hero portrait
  { url: "https://framerusercontent.com/images/ovSBHyGbwBjw6yToqmBKtbVIeu8.jpeg", path: "public/images/hero-portrait.jpeg" },
  // Selected Work project images
  { url: "https://framerusercontent.com/images/8e0LF3QgCjwJCUYnOFtanOlO5Uo.png", path: "public/images/project-zyver.png" },
  { url: "https://framerusercontent.com/images/BxAGpqF6YJq7mS8i8BygYDnjIMc.png", path: "public/images/project-lysten.png" },
  { url: "https://framerusercontent.com/images/8YAEqHNWFKsFMwihp2ASdG3B6hA.png", path: "public/images/project-nexura.png" },
  { url: "https://framerusercontent.com/images/ZB9BDzoYNcpSe2BTZPMSRgh8.png", path: "public/images/project-vividframe.png" },
  { url: "https://framerusercontent.com/images/DwSDy8zyFcWUn0laE0ryndxitmQ.png", path: "public/images/project-entuitive.png" },
  // Client logos
  { url: "https://framerusercontent.com/images/2B4gRLArmeAtLVV9mVkuuSTe1F4.svg", path: "public/images/logos/logo-01.svg" },
  { url: "https://framerusercontent.com/images/If7j8Iplo8wRNgYhdD2gxbnGslc.png", path: "public/images/logos/logo-02.png" },
  { url: "https://framerusercontent.com/images/oDbRq61DWUZcjpRRtYtesR2eH8.png", path: "public/images/logos/logo-03.png" },
  { url: "https://framerusercontent.com/images/1ozObqwN6EeZXGRbXPWTsHCoJ1Q.png", path: "public/images/logos/logo-04.png" },
  { url: "https://framerusercontent.com/images/rB7NDYcfXJ5htI9s86Xkaho2M.png", path: "public/images/logos/logo-05.png" },
  { url: "https://framerusercontent.com/images/Tzd5RWnnyp2Qqi0K1dwUVEfbzE.png", path: "public/images/logos/logo-06.png" },
  { url: "https://framerusercontent.com/images/9oiRSGgAf4KgAveeFDRtGOszlO8.png", path: "public/images/logos/logo-07.png" },
  { url: "https://framerusercontent.com/images/GMcN1QYAVkyCBO0anXVNwJHjbA.png", path: "public/images/logos/logo-08.png" },
  { url: "https://framerusercontent.com/images/07moBWTQqt9LuWaSo37nKTlBQ.png", path: "public/images/logos/logo-09.png" },
  { url: "https://framerusercontent.com/images/qHz9jIr6Y0I4Id4SNReK14Sr9g.png", path: "public/images/logos/logo-10.png" },
  { url: "https://framerusercontent.com/images/yZBqb0TSuHM0tSRCt16VjEKE3Mw.png", path: "public/images/logos/logo-11.png" },
  { url: "https://framerusercontent.com/images/WLhF8u3gCSW9vB6Ms7crPbrIqqQ.png", path: "public/images/logos/logo-12.png" },
  // Process section images
  { url: "https://framerusercontent.com/images/tRO6c86jUEgY0GVOL9jrEJ7c3k.png", path: "public/images/process-01.png" },
  { url: "https://framerusercontent.com/images/4WP5JFuugxjzdo4Vwb0W0ouxk.png", path: "public/images/process-02.png" },
  // Logo SVG
  { url: "https://framerusercontent.com/images/a5eAalmPASxlLAkEt0qPB5tJcC8.svg", path: "public/images/nestive-logo.svg" },
];

async function download(url, filePath) {
  const fullPath = join(ROOT, filePath);
  const dir = dirname(fullPath);
  if (!existsSync(dir)) await mkdir(dir, { recursive: true });
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    await writeFile(fullPath, buffer);
    console.log(`✓ ${filePath} (${(buffer.length / 1024).toFixed(1)}KB)`);
  } catch (err) {
    console.error(`✗ ${filePath}: ${err.message}`);
  }
}

async function main() {
  console.log(`Downloading ${assets.length} assets...`);
  // Batch downloads 4 at a time
  for (let i = 0; i < assets.length; i += 4) {
    const batch = assets.slice(i, i + 4);
    await Promise.all(batch.map((a) => download(a.url, a.path)));
  }
  console.log("Done!");
}

main();
