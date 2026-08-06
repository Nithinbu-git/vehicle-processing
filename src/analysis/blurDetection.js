const sharp = require("sharp");

async function detectBlur(imagePath) {
  const { data } = await sharp(imagePath)
    .greyscale()
    .resize(128, 128)
    .raw()
    .toBuffer({ resolveWithObject: true });

  let difference = 0;

  for (let i = 1; i < data.length; i++) {
    difference += Math.abs(data[i] - data[i - 1]);
  }

  const score = difference / data.length;

  return {
    score: Number(score.toFixed(2)),
    isBlurry: score < 12,
  };
}

module.exports = detectBlur;