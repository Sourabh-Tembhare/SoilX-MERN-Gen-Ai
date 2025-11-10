const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/databaseConnection");
const userRoute  = require("./routes/userRoute");


// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/v1", userRoute);





// Default route
app.get("/", (req, res) => {
  res.send("🌱 SoilX Server is running successfully...");
});

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


