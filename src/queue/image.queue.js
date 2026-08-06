const { Queue } = require("bullmq");
const redis = require("../config/redis");

const imageQueue = new Queue("image-processing", {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 5000,
    },
    removeOnComplete: true,
    removeOnFail: false,
  },
});

module.exports = imageQueue;