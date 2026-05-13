import axios from "axios";
import logger from "../Services/logger.service.js";

async function getWeatherData(req, res) {
  try {
    console.log("inside controller");

    const API_KEY = process.env.API_KEY;
    const BASE_URL = process.env.BASE_URL;

    console.log("API_key in controller: ", API_KEY);
    console.log("BASE_URL : ", BASE_URL);

    const city = req.body.city;
    console.log(city);

    const response = await axios.get(
      `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`,
    );

    const data = await response.data;
    console.log("data of axios response ", data);
    logger.info(`weather data fetched for city: ${city}`);
    return res.status(200).json(data);
  } catch (error) {
    logger.error(error.message);
    return res.status(500).json({ message: error.message });
  }
}

export default getWeatherData;
