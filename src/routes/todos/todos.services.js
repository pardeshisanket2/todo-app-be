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

    if (todoFilter === "ACTIVE") {
      matchStage.completed = false;
    }
    if (todoFilter === "COMPLETED") {
      matchStage.completed = true;
    }

    const todos = await TodosModel.aggregate([
      {
        $match: matchStage,
      },
      {
        $sort: {
          createdAt: -1,
        },
      },
      {
        $project: {
          _id: 1,
          message: 1,
          completed: 1,
          createdAt: 1,
          updatedAt: 1,
        },
      },
    ]);

    const totalCount = await TodosModel.countDocuments();

    return {
      todos,
      totalCount,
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
}

const todoService = new TodoService();
module.exports = {
  todoService,
};
