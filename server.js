const express = require("express");
const cors = require("cors");
const routes = require("./src/routes/index");
const chalk = require("chalk");
const connectMongoDb = require("./src/config/db");

const Todo = require("./src/models/todos/todos.model");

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

(async () => {
  await connectMongoDb();

  app.listen(port, () => {
    console.log(chalk.blue("URL:"), `    ${process.env.CLIENT_URL}`);
    console.log(chalk.blue("SERVER:"), ` ${process.env.SERVER}`);
    console.log(chalk.blue("ENV:"), ` ${process.env.NODE_ENV}`);
  });
})();
