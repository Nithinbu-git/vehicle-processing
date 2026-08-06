const sharp = require("sharp");

async function analyzeBrightness(imagePath) {
  const { data, info } = await sharp(imagePath)
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let total = 0;

  for (const pixel of data) {
    total += pixel;
  }

  const brightness = total / data.length;

  return {
    score: Number(brightness.toFixed(2)),
    isDark: brightness < 60,
  };
}

module.exports = analyzeBrightness;