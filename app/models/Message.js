module.exports = (sequelize, DataTypes) => {
    const Message = sequelize.define('Message', {
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        seen_by: {
            type: DataTypes.JSON, // Array of User IDs
            defaultValue: []
        },
        is_system_message: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    });

    Message.associate = (models) => {
        Message.belongsTo(models.User, { foreignKey: 'senderId', as: 'sender' });
        Message.belongsTo(models.ChatRoom, { foreignKey: 'chatRoomId', as: 'chatRoom' });
    };

    return Message;
};
