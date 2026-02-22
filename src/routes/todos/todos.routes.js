const express = require("express");
const router = express.Router();
const { getAllTodos, upsertTodo, deleteTodo } = require("./todos.controller");

router.route("/:_id").delete(deleteTodo);

router.route("/").get(getAllTodos).post(upsertTodo);

module.exports = router;
