const express = require("express");
const postsRouter = express.Router();
const {getPosts, getOnePost, getAuthorsPosts, addPost, editPost, delPost} = require("../controllers/postsController");
const { uploadFilesPost } = require("../middleware/upload");

postsRouter.get("/", getPosts);
postsRouter.get("/:id", getOnePost);
postsRouter.get("/author/:id", getAuthorsPosts);
postsRouter.post("/", uploadFilesPost, addPost );
postsRouter.put("/:id", uploadFilesPost, editPost);
postsRouter.delete("/:id", delPost);


module.exports = postsRouter;