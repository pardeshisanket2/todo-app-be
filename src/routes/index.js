const express = require("express");
const router = express.Router();

router.use("/app-version", require("./app-version/app-version.routes"));

module.exports = router;
