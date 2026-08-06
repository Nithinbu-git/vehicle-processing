const imageService = require("../services/image.service");

async function uploadImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    const result = await imageService.uploadImage(req.file);

    // Duplicate image
    if (result.duplicate) {
      return res.status(409).json({
        success: false,
        message: "Duplicate image detected",
        processingId: result.image.id,
        status: result.image.status,
      });
    }

    // New image
    return res.status(202).json({
      success: true,
      processingId: result.image.id,
      status: result.image.status,
      message: "Image uploaded successfully. Processing started.",
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  uploadImage,
};