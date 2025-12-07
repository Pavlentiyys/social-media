const { Comments, Users } = require("../models");

module.exports.getComments = async (req, res) => {
    try {
        const postId = req.params.postId;
        const comments = await Comments.findAll({ where: { postId: postId } });

        // Получение авторов комментариев
        const commentsWithAuthors = await Promise.all(comments.map(async (comment) => {
            const author = await Users.findByPk(comment.userId);
            return {
                ...comment.toJSON(),
                author: {
                    name: author.name,
                    avatar: author.image
                }
            };
        }));

        res.json(commentsWithAuthors);
    } catch (error) {
        res.status(500).json({error: "failed fetch request"});
    }
};

module.exports.addComment = async (req, res) => {
  try {
    const { postId, comment } = req.body;  
    const authorId = req.user.id;          

    const newComment = await Comments.create({
      comment,
      userId: authorId,
      postId
    });

    res.status(201).json(newComment);  // Возвращаем созданный комментарий
  } catch (error) {
    res.status(500).json({ error: "Failed to add comment" });
  }
};

module.exports.deleteComment = async (req, res) => {
    try {
        const commentId = req.params.commentId;
    
        await Comments.destroy({ 
            where: {
                id: commentId,
            },
        });
    
        res.json("DELETED SUCCESSFULY")
    } catch (error) {
        res.status(500).json({error: "failed fetch request"});
    }
};

