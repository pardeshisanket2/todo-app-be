const { appVersionService } = require("./app-version.service");

exports.version = async (req, res, next) => {
  try {
    const result = await appVersionService.version();
    if (!result) throw new Error("Something went wrong...");
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
