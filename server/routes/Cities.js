const express = require("express");
const cityRouter = express.Router();
const { getCities } = require("../controllers/citiesControllers");

cityRouter.get("/", getCities);

module.exports = cityRouter;