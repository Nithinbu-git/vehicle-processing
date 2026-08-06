const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const uploadController = require("../controllers/upload.controller");

/**
 * @swagger
 * /api/images:
 *   post:
 *     summary: Upload a vehicle image
 *     description: Uploads a vehicle image for asynchronous analysis.
 *     tags:
 *       - Images
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       202:
 *         description: Image uploaded successfully
 *       409:
 *         description: Duplicate image detected
 *       400:
 *         description: Invalid request
 */

router.post(
  "/images",
  upload.single("image"),
  uploadController.uploadImage
);

module.exports = router;