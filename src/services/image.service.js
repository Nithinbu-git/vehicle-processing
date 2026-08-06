const { v4: uuid } = require("uuid");

const prisma = require("../config/prisma");
const imageQueue = require("../queue/image.queue");
const generateHash = require("../utils/hash");

async function uploadImage(file) {
  const hash = await generateHash(file.path);

  // Check if image already exists
  const existingImage = await prisma.image.findUnique({
    where: {
      hash,
    },
  });

  if (existingImage) {
    return {
      duplicate: true,
      image: existingImage,
    };
  }

  // Save new image
  const image = await prisma.image.create({
    data: {
      id: uuid(),
      originalName: file.originalname,
      storedName: file.filename,
      filePath: file.path,
      mimeType: file.mimetype,
      fileSize: file.size,
      hash,
      status: "PENDING",
    },
  });

  // Queue processing
  await imageQueue.add("process-image", {
    imageId: image.id,
    filePath: image.filePath,
    hash,
  });

  return {
    duplicate: false,
    image,
  };
}

module.exports = {
  uploadImage,
};