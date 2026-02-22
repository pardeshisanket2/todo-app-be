require("dotenv").config();

class AppVersionService {
  async version() {
    const result = {
      version: process.env.VERSION || undefined,
      server: process.env.SERVER || undefined,
      port: process.env.PORT || undefined,
      enviroment: process.env.NODE_ENV || undefined,
    };
    return result;
  }
}

const appVersionService = new AppVersionService();
module.exports = {
  appVersionService,
};
