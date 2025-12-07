module.exports = (sequelize, DataTypes) => {
    const Users = sequelize.define("Users", {
        image: {
            type: DataTypes.STRING(),
            allowNull: true,
        },
        name: {
            type: DataTypes.STRING(65),
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(45),
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING(20),
            allowNull: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        role: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
        },
    }, { timestamps: false });
    Users.associate = (models) => {
        Users.hasMany(models.Posts, {
            onDelete: "cascade",
            foreignKey: "userId",
        });
        Users.hasMany(models.Comments, {
            onDelete: "cascade",
            foreignKey: "userId",
        })
        Users.hasMany(models.Likes, {
            onDelete: "cascade",
            foreignKey: "userId",
        });
        Users.hasMany(models.Support, {
            onDelete: "cascade",
            foreignKey: "userId",
        })};
       
    return Users;
};