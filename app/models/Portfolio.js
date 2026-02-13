module.exports = (sequelize, DataTypes) => {
    const Portfolio = sequelize.define('Portfolio', {
        settings: {
            type: DataTypes.JSON, // Layout preferences, customized URL slug, etc.
            defaultValue: {}
        },
        intro_text: {
            type: DataTypes.TEXT
        }
    });

    Portfolio.associate = (models) => {
        Portfolio.belongsTo(models.User, { foreignKey: 'userId', as: 'owner' });
    };

    return Portfolio;
};
