const { Cities } = require("../models");

module.exports.getCities = async (req, res) => {
    const allCities = await Cities.findAll();
    res.json(allCities);
}