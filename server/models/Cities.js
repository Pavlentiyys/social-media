module.exports = (sequelize, DataTypes) => {
    const Cities = sequelize.define("Cities", {
        name: {
            type: DataTypes.STRING(55),
            allowNull: false,
        }
    }, { timestamps: false});
    Cities.associate = (models) => {
        Cities.hasMany(models.Users, {
            onDelete: "cascade",
            foreignKey: "cityId",
        });
    };
    return Cities;
};