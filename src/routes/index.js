const express = require("express");
const router = express.Router();

router.use("/app-version", require("./app-version/app-version.routes"));
router.use("/todo", require("./todos/todos.routes"));

module.exports = router;
