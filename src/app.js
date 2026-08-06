const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const uploadRoutes = require("./routes/upload.routes");
const statusRoutes = require("./routes/status.routes");
const resultsRoutes = require("./routes/results.routes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Vehicle Image Processing Pipeline API is running",
  });
});

// Swagger Documentation
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// API Routes
app.use("/api", uploadRoutes);
app.use("/api", statusRoutes);
app.use("/api", resultsRoutes);

// Error Handler (Always Last)
app.use(errorHandler);

module.exports = app;