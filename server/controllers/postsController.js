const { DateTime } = require("luxon");
const { Posts, Users} = require("../models");

module.exports.getPosts = async (req, res) => {
        try {
                const allPosts = await Posts.findAll();
                res.json(allPosts);
        } catch (error) {
                console.error("Error fetching posts:", error);
                res.status(500).json({ error: "Failed to fetch posts" });
        }
};

module.exports.getOnePost = async (req, res) => {
        const postId = req.params.id;
        const post = await Posts.findByPk(postId); 
        const authorInfo = await Users.findByPk(post.userId);
        const author = authorInfo.name;
        const avatar = authorInfo.image;
        const email = authorInfo.email;
        res.json({ post, author, avatar, email });
}

module.exports.getAuthorsPosts = async (req, res) => {
    const userId = req.params.id;
    const posts = await Posts.findAll({ where: {userId: userId}});
    res.json(posts);
}

module.exports.addPost = async (req, res) => {
        try {
            const { title, description, address, city, userId } = req.body;
            const imageUrl = req.files["image"] ? req.files["image"][0] : null;
            // Проверяем наличие обязательных полей
            if (!title || !description || !address) {
                return res.status(400).json({ error: "Title, description, city and address are required" });
            }
            
        const currentDate = DateTime.now();
        const formattedDate = currentDate.toFormat("dd.MM.yyyy");
        
            const newPost = {
                title: title,
                description: description,
                address: address,
                city: city,
                image: imageUrl ? imageUrl.filename : null,
                userId: userId,
                date: formattedDate,
            };
    
            const createdPost = await Posts.create(newPost);
    
            res.json(createdPost);
        } catch (error) {
            console.error("Error creating post:", error);
            res.status(500).json({ error: "Failed to create post" });
        }
};
    
    module.exports.editPost = async (req, res) => {
        const postId = req.params.id;
        const { title, description, city, address } = req.body;
        const imageUrl = req.files["image"] ? req.files["image"][0] : null;
        const videoUrl = req.files["video"] ? req.files["video"][0] : null;
    
        try {
            const currentPost = await Posts.findByPk(postId);
    
            const editedFields = {
                title: title,
                description: description,
                city: city,
                address: address,
                image: imageUrl ? imageUrl.filename : currentPost.image,
                video: videoUrl ? videoUrl.filename : currentPost.video,
            };
    
            const updatedPost = await Posts.update(editedFields, { where: { id: postId } });
    
            if (updatedPost[0] === 1) {
                res.json({ success: true, message: "Post updated successfully" });
            } else {
                res.status(404).json({ success: false, error: "Post not found or no changes were made" });
            }
        } catch (error) {
            console.error("Error updating post:", error);
            res.status(500).json({ error: "Failed to update post" });
        }
    };

    module.exports.delPost = async (req, res) => {
        const postId = req.params.id;
        try {
            const deletedCount = await Posts.destroy({ where: { id: postId } });
    
            if (deletedCount === 1) {
                res.json({ success: true, message: "Post deleted successfully" });
            } else {
                res.status(404).json({ success: false, error: "Post not found" });
            }
        } catch (error) {
            console.error("Error deleting post:", error);
            res.status(500).json({ error: "Failed to delete post" });
        }
    };

