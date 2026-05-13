// import fs from "fs";

// const logValidationResult = async function (content) {
//   await fs.appendFile(
//     "./../log/logUser.log.txt",
//     `\n${content}`,
//     (err, res) => {
//       if (err) {
//         console.log(err);
//       } else {
//         console.log(res);
//       }
//     },
//   );
// };

// export { logValidationResult };

// import winston from "winston/lib/winston/config";
import winston from "winston";
import fs from "fs";
import path from "path";
import { info, log } from "console";

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:MM:SS" }),
    winston.format.printf(
      (info) =>
        `[${info.timestamp}] : ${info.level.toUpperCase()} : ${info.message}`,
    ),
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      // filename: path.join(__dirname, logs, "logUser.log.txt"),
      // filename: "./../logs/logUser.log.txt",
      filename: "./logs/logUser.log.txt",
    }),
  ],
});

export default logger;
