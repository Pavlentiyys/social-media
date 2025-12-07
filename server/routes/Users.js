const express = require("express");
const usersRouter = express.Router();
const {
    regUser, 
    loginUser,
    changePassword, 
    authUser, 
    editProfile, 
    getUser,
    getMyPosts, 
    userRating,
    getProfile,
    getProfileBar,
    userRoles,
    changeRole
} = require("../controllers/usersController");

const { uploadAvatar } = require("../middleware/upload");
const { authToken} = require("../middleware/auth");

usersRouter.post("/reg", uploadAvatar, regUser);
usersRouter.post("/login", loginUser);
usersRouter.put("/change/password", authToken, changePassword);
usersRouter.get("/auth", authToken, authUser);
usersRouter.get("/rating", userRating);
usersRouter.get("/profile", authToken, getProfile);
usersRouter.get("/author/:id", getUser);
usersRouter.get("/navbar", authToken, getProfileBar);
usersRouter.put("/edit", uploadAvatar, authToken, editProfile);
usersRouter.get("/admin", userRoles);
usersRouter.get("/posts", authToken, getMyPosts);
usersRouter.put("/admin/change/:id", changeRole);


module.exports = usersRouter;