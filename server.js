const express = require("express");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  return res.status(200).json("All's good!");
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
