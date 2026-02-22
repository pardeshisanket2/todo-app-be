const express = require("express");
const cors = require("cors");
const routes = require("./src/routes/index");

// Enviroment Setup
const envFile =
  process.env.NODE_ENV === "production"
    ? ".env.production"
    : ".env.development";

require("dotenv").config({ path: envFile });

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
  }),
);

app.get("/", (req, res) => {
  return res.status(200).json("All's good!");
});

app.use("/", routes);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
