module.exports = (sequelize, DataTypes) => {
    const JobLead = sequelize.define('JobLead', {
        fromUserId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        toUserId: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        budget_range: {
            type: DataTypes.STRING // e.g., "$1000 - $2000"
        },
        status: {
            type: DataTypes.ENUM('pending', 'accepted', 'rejected', 'completed'),
            defaultValue: 'pending'
        }
    });

    JobLead.associate = (models) => {
        JobLead.belongsTo(models.User, { foreignKey: 'fromUserId', as: 'sender' });
        JobLead.belongsTo(models.User, { foreignKey: 'toUserId', as: 'recipient' });
    };

    return JobLead;
};
