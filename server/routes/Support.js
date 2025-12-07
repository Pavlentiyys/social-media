const express = require("express");
const supportRouter = express.Router();
const { getSupports, postSupport} = require("../controllers/supportController");
const { authToken } = require("../middleware/auth");


supportRouter.get("/", getSupports);
supportRouter.post("/", authToken, postSupport);

module.exports = supportRouter;