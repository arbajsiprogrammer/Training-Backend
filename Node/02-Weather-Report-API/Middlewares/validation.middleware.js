import logger from "../Services/logger.service.js";
import schema from "../Services/schemaProvider.service.js";

async function isUrlValid(req, res, next) {
  try {
    console.log("inside middleware");

    const result = await schema.validate({ url: req.url, city: req.body.city });
    console.log("result inside middleware : ", result);

    if (result.error) {
      logger.error(result.error.message);
      return res.status(400).json({ message: result.error.message });
    }

    req.value = result.value;

    next();
  } catch (error) {
    logger.error(error.message);
    return res.status(500).json({ message: error.message });
  }
}

export default isUrlValid;
