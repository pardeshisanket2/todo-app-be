const express = require("express");
const router = express.Router();
const todoController = require("./todos.controller");

router
  .route("/:_id")
  .patch(todoController.toggleTodo)
  .delete(todoController.deleteTodo);

router
  .route("/")
  .get(todoController.getAllTodos)
  .post(todoController.upsertTodo);

module.exports = router;
