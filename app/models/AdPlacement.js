module.exports = (sequelize, DataTypes) => {
    const AdPlacement = sequelize.define('AdPlacement', {
        location: {
            type: DataTypes.STRING, // 'sidebar', 'feed', 'profile_bottom'
            allowNull: false
        },
        enabled: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        code_snippet: {
            type: DataTypes.TEXT
        }
    });

    return AdPlacement;
};
