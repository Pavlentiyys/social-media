const express = require("express");
const likesRouter = express.Router();
const { toggleLike, likedPost} = require("../controllers/likesControlller");
const { authToken } = require("../middleware/auth");

likesRouter.post("/", authToken, toggleLike);
likesRouter.get("/:id", likedPost);

module.exports = likesRouter;
