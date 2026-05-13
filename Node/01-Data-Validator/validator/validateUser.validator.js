import { schema } from "../schema/schemaUser.schema.js";
import logger from "../service/logUser.service.js";
import { printUser } from "../service/printUser.service.js";

// const validateData = async function (userData) {
//   try {
//     const result = await isValid(userData);
//     console.log(result, "inside the validateData ");
//   } catch (error) {
//     return "error";
//   }
// };

const isValid = async function (userData) {
  try {
    const result = await schema.validate(userData);
    // console.log(result.error.message, "inside the isValid ");
    printUser(result);
    // return result;
  } catch (error) {
    console.log(error);
    logger.error(error.message);
    // return "error";
  }
};
export { isValid };
