module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        username: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        role: {
            type: DataTypes.ENUM('designer', 'admin'),
            defaultValue: 'designer'
        },
        bio: {
            type: DataTypes.TEXT
        },
        title: {
            type: DataTypes.STRING,
            defaultValue: 'Visual Designer'
        },
        location: {
            type: DataTypes.STRING
        },
        avatar: {
            type: DataTypes.STRING,
            defaultValue: '/images/default-avatar.png'
        },
        skills: {
            type: DataTypes.JSON, // Stores array of strings
            defaultValue: []
        },
        external_links: {
            type: DataTypes.JSON, // Stores object { behance: '', dribbble: '' }
            defaultValue: {}
        },
        ad_preferences: {
            type: DataTypes.JSON,
            defaultValue: { show_ads: true }
        }
    });

    User.associate = (models) => {
        User.hasMany(models.Project, { foreignKey: 'userId', as: 'projects' });
        User.hasMany(models.JobLead, { foreignKey: 'fromUserId', as: 'sentJobLeads' });
        User.hasMany(models.JobLead, { foreignKey: 'toUserId', as: 'receivedJobLeads' });
        User.hasMany(models.Message, { foreignKey: 'senderId', as: 'sentMessages' });
        User.hasMany(models.Message, { foreignKey: 'receiverId', as: 'receivedMessages' });
        User.hasOne(models.Portfolio, { foreignKey: 'userId', as: 'portfolioSettings' });
    };

    return User;
};
