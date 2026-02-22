const { todoService } = require("./todos.services");

/**
 *  @desc     Create/Update Todo API
 *  @author   Sanket Pardeshi
 *  @since    2 Feb 2026
 *  @api      /
 *  @method   POST
 **/
exports.upsertTodo = async (req, res, next) => {
  try {
    const result = await todoService.upsertTodo({
      todo: req.body,
    });
    if (!result) throw new Error("Something went wrong...");

    const httpCode = req.method === "POST" ? 201 : 200;
    const successMessage =
      req.method === "POST"
        ? "Todo created successfully!"
        : "Todo updated successfully!";

    res.status(httpCode).json({ data: result, message: successMessage });
  } catch (error) {
    next(error);
  }
};

/**
 *  @desc     Get All Todos API using filters
 *  @author   Sanket Pardeshi
 *  @since    2 Feb 2026
 *  @api      /
 *  @method   GET
 **/
exports.getAllTodos = async (req, res, next) => {
  try {
    const { todoFilter } = req.query;

    const result = await todoService.getAllTodos({ todoFilter });
    if (!result) throw new Error("Something went wrong...");

    res.status(200).json({ data: result, message: "Retrieved all Todos!" });
  } catch (error) {
    next(error);
  }
};

/**
 *  @desc     Delete Todo API
 *  @author   Sanket Pardeshi
 *  @since    2 Feb 2026
 *  @api      /
 *  @method   GET
 **/
exports.deleteTodo = async (req, res, next) => {
  try {
    const { _id } = req.params;

    const result = await todoService.deleteTodo({ _id });
    if (!result)
      throw new Error({
        code: 404,
        message: "Todo not found or already deleted.",
      });

    return res
      .status(200)
      .json({ data: result, message: "Todo deleted successfully!" });
  } catch (error) {
    next(error);
  }
};
