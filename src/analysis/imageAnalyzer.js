const analyzeBrightness = require("./brightnessAnalysis");
const detectBlur = require("./blurDetection");
const extractText = require("./ocrExtraction");
const validateIndianPlate = require("./numberPlateValidator");

async function analyzeImage(filePath) {
  const brightness = await analyzeBrightness(filePath);
  const blur = await detectBlur(filePath);

  const extractedText = await extractText(filePath);

  const plate = validateIndianPlate(extractedText);

  const issues = [];

  if (brightness.isDark) {
    issues.push("LOW_BRIGHTNESS");
  }

  if (blur.isBlurry) {
    issues.push("BLURRY_IMAGE");
  }

  if (!plate.isValid) {
    issues.push("INVALID_NUMBER_PLATE");
  }

  return {
    brightnessScore: brightness.score,
    blurScore: blur.score,

    extractedText,

    numberPlate: plate.numberPlate,

    plateValid: plate.isValid,

    confidence: 0.90,

    issues,
  };
}

module.exports = analyzeImage;