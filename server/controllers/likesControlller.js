const { Likes, Posts } = require("../models");

module.exports.toggleLike = async (req, res) => {
    try {
        const { postId } = req.body;
        const userId = req.user.id;

        const found = await Likes.findOne({ where: { postId: postId, userId: userId}
        });
        if (!found) {
            await Likes.create({postId: postId, userId: userId });
            res.json({liked: true});
        } else {
            await Likes.destroy({
                where: { postId: postId, userId: userId },
            });
            res.json({liked: false});
        } 
    } catch (error) {
        res.status(500).json({error: "Failed fetch request"});
    }
}

module.exports.likedPost = async (req, res) => {
    try {
        const postId = req.params.id;
        const likedPosts = await Likes.findAll({where: {postId: postId}})
        if (likedPosts) {
            res.json(likedPosts)
        } else {
            res.status(404).json("likes not found");
        }
    } catch (error) {
        res.status(500).json({error: "failed fetch request"})
    }
} 