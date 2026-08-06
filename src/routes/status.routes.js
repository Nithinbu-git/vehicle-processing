const express = require("express");

const router = express.Router();

const statusController = require("../controllers/status.controller");

/**
 * @swagger
 * /api/processing/{id}/status:
 *   get:
 *     summary: Get processing status
 *     description: Returns the processing status of an uploaded image.
 *     tags:
 *       - Processing
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing ID
 *     responses:
 *       200:
 *         description: Processing status returned successfully
 *       404:
 *         description: Image not found
 */

router.get(
  "/processing/:id/status",
  statusController.getStatus
);

module.exports = router;