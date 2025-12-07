module.exports = (sequelize, DataTypes) => {
    const Posts = sequelize.define("Posts", {
        title: {
            type: DataTypes.STRING(55),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        city: {
            type: DataTypes.STRING(60),
            allowNull: false,
        },
        address: {
          type: DataTypes.STRING(100),
          allowNull: false,  
        },
        image: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        date: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    }, {timestamps: false});
    Posts.associate = (models) => {
        Posts.hasMany(models.Comments, {
            onDelete: "cascade",
            foreignKey: "postId",
        });
        Posts.hasMany(models.Likes, {
            onDelete: "cascade",
            foreignKey: "postId",
        });
    };
    return Posts;
}
