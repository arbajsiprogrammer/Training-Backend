import prompt from "prompt-sync";
import logger from "./logUser.service.js";
// import prompt from "prompt-sync";
// const prompt = require("prompt-sync")();

const ps = prompt({ sigint: true });

const getUserData = function () {
  try {
    const name = ps("enter name ");
    const email = ps("enter email ");
    const password = ps("enter password ", { echo: "*" });

    const user = {
      name,
      email,
      password,
    };

    return user;
  } catch (error) {
    console.log(error);
    logger.error(error.message);
    // return "error";
  }
};

export { getUserData };
