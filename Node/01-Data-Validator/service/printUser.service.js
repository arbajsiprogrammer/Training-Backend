import fs from "fs";
import logger from "./logUser.service.js";
import { json } from "stream/consumers";

const printUser = function (result) {
  console.log(result, "...inside Print user");
  let content = "";
  try {
    // if (result.error) {
    //   content = `validation error...${result.error}`;
    //   logger.error(content);
    // } else {
    //   content = `${Date.now()}...Success : ${result}`;
    //   // content = `success...${result.value}`;
    //   logger.info(content);
    // }

    if (result.error) {
      // printUser(result.error.message, "error");
      logger.error(
        `Validation Error...${JSON.stringify(result.error.message)}`,
      );
    } else {
      // printUser(result.value, "info");
      logger.info(`Success...${JSON.stringify(result.value)}`);
    }
  } catch (error) {
    console.log(error);
    logger.error(error.message);
    // return "error";
  }
};

export { printUser };
