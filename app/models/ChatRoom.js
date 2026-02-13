module.exports = (sequelize, DataTypes) => {
    const ChatRoom = sequelize.define('ChatRoom', {
        participants: {
            type: DataTypes.JSON, // Array of user IDs
            defaultValue: []
        },
        type: {
            type: DataTypes.ENUM('private', 'group', 'job'),
            defaultValue: 'private'
        },
        last_message: {
            type: DataTypes.TEXT
        },
        last_message_at: {
            type: DataTypes.DATE
        }
    });

    ChatRoom.associate = (models) => {
        ChatRoom.hasMany(models.Message, { foreignKey: 'chatRoomId', as: 'messages' });
    };

    return ChatRoom;
};
