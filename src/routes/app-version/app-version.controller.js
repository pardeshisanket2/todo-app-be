const { appVersionService } = require("./app-version.service");

/**
 *  @desc     App Version API
 *  @author   Sanket Pardeshi
 *  @since    2 Feb 2026
 *  @api      /
 *  @method   GET
 **/
exports.version = async (req, res, next) => {
  try {
    const result = await appVersionService.version();
    if (!result) throw new Error("Something went wrong...");
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
