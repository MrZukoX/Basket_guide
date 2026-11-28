import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const source = "www/favicon.svg";
const densities = [
  ["mdpi", 48],
  ["hdpi", 72],
  ["xhdpi", 96],
  ["xxhdpi", 144],
  ["xxxhdpi", 192]
];

for (const [density, size] of densities) {
  const directory = `android/app/src/main/res/mipmap-${density}`;
  await mkdir(directory, { recursive: true });

  for (const name of ["ic_launcher", "ic_launcher_round"]) {
    await sharp(source)
      .resize(size, size)
      .png()
      .toFile(`${directory}/${name}.png`);
  }
}