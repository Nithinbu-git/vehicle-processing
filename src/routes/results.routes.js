const express = require("express");

const router = express.Router();

const resultsController = require("../controllers/results.controller");

/**
 * @swagger
 * /api/processing/{id}/results:
 *   get:
 *     summary: Get image analysis results
 *     description: Returns the analysis generated for the uploaded image.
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
 *         description: Analysis returned successfully
 *       404:
 *         description: Image not found
 */

router.get(
  "/processing/:id/results",
  resultsController.getResults
);

module.exports = router;