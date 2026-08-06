require("dotenv").config();

const { Worker } = require("bullmq");

const redis = require("../config/redis");
const prisma = require("../config/prisma");
const analyzeImage = require("../analysis/imageAnalyzer");

const worker = new Worker(
  "image-processing",
  async (job) => {
    const { imageId, filePath } = job.data;

    console.log(`📸 Processing Image: ${imageId}`);

    try {
      // Update status → PROCESSING
      await prisma.image.update({
        where: { id: imageId },
        data: {
          status: "PROCESSING",
          processingAt: new Date(),
        },
      });

      // Analyze image
      const result = await analyzeImage(filePath);

      // Save analysis
      await prisma.analysis.create({
        data: {
  imageId,

  brightnessScore: result.brightnessScore,

  blurScore: result.blurScore,

  extractedText: result.extractedText,

  numberPlate: result.numberPlate,

  plateValid: result.plateValid,

  confidence: result.confidence,

  issues: result.issues,
},
    });

      // Update status → COMPLETED
      await prisma.image.update({
        where: { id: imageId },
        data: {
          status: "COMPLETED",
          completedAt: new Date(),
        },
      });

      console.log(`✅ Completed: ${imageId}`);
    } catch (error) {
      console.error(error);

      await prisma.image.update({
        where: { id: imageId },
        data: {
          status: "FAILED",
          failureReason: error.message,
        },
      });

      throw error;
    }
  },
  {
    connection: redis,
  }
);

worker.on("ready", () => {
  console.log("🚀 Image Worker Started");
});

worker.on("failed", (job, err) => {
  console.log(`❌ Job ${job.id} failed`);
});

worker.on("completed", (job) => {
  console.log(`✅ Job ${job.id} completed`);
});