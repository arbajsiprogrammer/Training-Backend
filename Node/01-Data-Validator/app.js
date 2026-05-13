import { printUser } from "./service/printUser.service.js";
import { getUserData } from "./service/scanUser.service.js";
import { isValid } from "./validator/validateUser.validator.js";

// reading the data
const userData = getUserData();
// console.log("userdata in app.js from getUserData...", userData);

isValid(userData);
