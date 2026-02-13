module.exports = (sequelize, DataTypes) => {
    const DiscoverySignal = sequelize.define('DiscoverySignal', {
        type: {
            type: DataTypes.ENUM('chat_started', 'job_passed', 'profile_updated'),
            allowNull: false
        },
        metadata: {
            type: DataTypes.JSON,
            defaultValue: {}
        }
    });

    DiscoverySignal.associate = (models) => {
        DiscoverySignal.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    };

    return DiscoverySignal;
};
