const sharp = require("sharp");
const Tesseract = require("tesseract.js");
const path = require("path");

async function extractText(imagePath) {
  try {
    const metadata = await sharp(imagePath).metadata();

    const width = metadata.width;
    const height = metadata.height;

    // Crop lower-middle region (where number plates usually are)
    const croppedImage = imagePath.replace(/\.(jpg|jpeg|png)$/i, "_crop.png");

    await sharp(imagePath)
      .extract({
        left: Math.floor(width * 0.25),
        top: Math.floor(height * 0.55),
        width: Math.floor(width * 0.5),
        height: Math.floor(height * 0.3),
      })
      .toFile(croppedImage);

    const {
      data: { text },
    } = await Tesseract.recognize(croppedImage, "eng", {
      logger: () => {},
    });

    const cleaned = text
      .replace(/\n/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    console.log("OCR TEXT:", cleaned);

    return cleaned;
  } catch (err) {
    console.error(err);

    return "";
  }
}

module.exports = extractText;