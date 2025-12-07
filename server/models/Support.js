module.exports = (sequelize, DataTypes) => {
    const Support = sequelize.define("Support", {
        text: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        date: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    }, {timestamps: false});
    return Support;
}