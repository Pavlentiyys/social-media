const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const db = require("./models");
const PORT = 3000;

app.use(express.json());
app.use(cors());
app.use("/images", express.static(path.join(__dirname, "uploads/images")))

const usersRouter = require("./routes/Users");
app.use("/user", usersRouter);
const postsRouter = require("./routes/Posts");
app.use("/posts", postsRouter);
const likesRouter = require("./routes/Likes");
app.use("/likes", likesRouter);
const commentsRouter = require("./routes/Comments");
app.use("/comments", commentsRouter);
const cityRouter = require("./routes/Cities");
app.use("/city", cityRouter);
const supportRouter = require("./routes/Support");
app.use("/support", supportRouter);

db.sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})