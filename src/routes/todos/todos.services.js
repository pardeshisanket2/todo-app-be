const TodosModel = require("../../models/todos/todos.model");
const mongoose = require("mongoose");

class TodoService {
  async upsertTodo({ todo }) {
    const { _id } = todo;

    if (!_id) {
      delete todo._id;
    }

    const result = await TodosModel.findOneAndUpdate(
      { _id: _id || new mongoose.Types.ObjectId() },
      {
        $set: { ...todo },
      },
      { upsert: true, new: true, runValidators: true },
    );
    return result;
  }

  async getAllTodos({ todoFilter }) {
    const matchStage = {
      isDeleted: false,
    };

    if (todoFilter?.toLowerCase() === "active") {
      matchStage.isCompleted = false;
    }
    if (todoFilter?.toLowerCase() === "completed") {
      matchStage.isCompleted = true;
    }

    const result = await TodosModel.aggregate([
      {
        $match: matchStage,
      },
      {
        $facet: {
          todos: [
            { $sort: { createdAt: -1 } },
            {
              $project: {
                _id: 1,
                message: 1,
                isCompleted: 1,
                createdAt: 1,
                updatedAt: 1,
              },
            },
          ],
          totalCount: [{ $count: "count" }],
        },
      },
    ]);

    return {
      todos: result[0].todos,
      totalCount: result[0].totalCount[0]?.count || 0,
    };
  }

  async deleteTodo({ _id }) {
    const result = await TodosModel.findOneAndUpdate(
      { _id },
      {
        $set: { isDeleted: true },
      },
      { returnDocument: "after" },
    );
    return result;
  }

  async toggleTodo({ _id }) {
    const todo = await TodosModel.findOne({
      _id,
      isDeleted: false,
    });

    if (!todo) throw new Error("Todo not found");

    todo.isCompleted = !todo.isCompleted;

    await todo.save();

    return todo;
  }
}

const todoService = new TodoService();
module.exports = {
  todoService,
};
