module.exports = (sequelize, DataTypes) => {
    const Project = sequelize.define('Project', {
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT
        },
        images: {
            type: DataTypes.JSON, // Array of image URLs
            defaultValue: []
        },
        tags: {
            type: DataTypes.JSON, // Array of tags
            defaultValue: []
        },
        visibility: {
            type: DataTypes.ENUM('public', 'community'),
            defaultValue: 'public'
        }
    });

    Project.associate = (models) => {
        Project.belongsTo(models.User, { foreignKey: 'userId', as: 'designer' });
    };

    return Project;
};
