const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { verifyConnection } = require("./config/database");
const debugRoutes = require("./routes/debugRoutes");
const studentRoutes = require("./routes/studentRoutes");
const careerRoutes = require("./routes/careerRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", debugRoutes);
app.use("/api", studentRoutes);
app.use("/api", careerRoutes);
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        application: "CareerGraph"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    console.log(`🚀 CareerGraph server running on port ${PORT}`);

    await verifyConnection();
});