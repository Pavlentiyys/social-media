const express = require("express");
const commentsRouter = express.Router();
const { getComments, addComment, deleteComment } = require("../controllers/commentsController");
const { authToken } = require("../middleware/auth");

commentsRouter.get("/:postId", getComments);
commentsRouter.post("/", authToken, addComment);
commentsRouter.delete("/:commentId", authToken, deleteComment);

module.exports = commentsRouter;