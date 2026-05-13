import express from "express";
import isUrlValid from "../Middlewares/validation.middleware.js";
import getWeatherData from "../Controllers/weather.controller.js";
const router = express.Router();

router.get("/weather", isUrlValid, getWeatherData);

export default router;
