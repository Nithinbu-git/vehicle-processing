const prisma = require("../config/prisma");

async function getStatus(req, res, next) {
  try {
    const { id } = req.params;

    const image = await prisma.image.findUnique({
      where: { id },
      select: {
        id: true,
        status: true,
        uploadedAt: true,
        processingAt: true,
        completedAt: true,
        failureReason: true,
      },
    });

    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Image not found",
      });
    }

    return res.json({
      success: true,
      processingId: image.id,
      status: image.status,
      uploadedAt: image.uploadedAt,
      processingAt: image.processingAt,
      completedAt: image.completedAt,
      failureReason: image.failureReason,
    });

  } catch (err) {
    next(err);
  }
}

module.exports = {
  getStatus,
};