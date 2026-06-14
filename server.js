const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("html"));

const interviewRoutes = require(
  "./routes/interviewRoutes"
);

app.use("/api", interviewRoutes);

app.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});