const db = require('../models');
const { Op } = require('sequelize');

class ChatService {
    /**
     * Create or retrieve an existing chat room
     * @param {Array} participants - Array of user IDs
     * @param {String} type - 'private', 'group', 'job'
     */
    async createRoom(participants, type = 'private') {
        // For private chats, check if room already exists
        if (type === 'private') {
            const existingRoom = await this.findPrivateRoom(participants);
            if (existingRoom) return existingRoom;
        }

        const room = await db.ChatRoom.create({
            participants: participants.sort((a, b) => a - b),
            type,
            last_message: '',
            last_message_at: new Date()
        });

        return room;
    }

    /**
     * Find a private room between two participants
     */
    async findPrivateRoom(participants) {
        // This is a simplified check. In production, use a more robust JSON query.
        // For now, we fetch all rooms involved with the user and filter in JS.
        // Optimization: Use separate Participants table for easier querying.
        // Given the spec, we'll traverse.

        const sortedParticipants = participants.sort((a, b) => a - b);
        const rooms = await db.ChatRoom.findAll({
            where: {
                type: 'private'
            }
        });

        return rooms.find(room => {
            const p = room.participants.sort((a, b) => a - b);
            return JSON.stringify(p) === JSON.stringify(sortedParticipants);
        });
    }

    /**
     * Send a message to a room
     */
    async sendMessage(roomId, senderId, content, isSystem = false) {
        const message = await db.Message.create({
            chatRoomId: roomId,
            senderId: isSystem ? null : senderId,
            content,
            is_system_message: isSystem,
            seen_by: isSystem ? [] : [senderId] // Sender has seen it
        });

        // Update room's last message
        await db.ChatRoom.update({
            last_message: isSystem ? 'System Message' : content,
            last_message_at: new Date()
        }, {
            where: { id: roomId }
        });

        return message;
    }

    /**
     * Get recent chats for a user
     */
    async getRecentChats(userId) {
        // Fetch all rooms where userId is in participants
        // SQLite JSON contains query can be tricky, so we fetch and filter
        const allRooms = await db.ChatRoom.findAll({
            order: [['last_message_at', 'DESC']],
            include: [{
                model: db.Message,
                as: 'messages',
                limit: 1,
                order: [['createdAt', 'DESC']]
            }]
        });

        const userRooms = allRooms.filter(room => {
            return room.participants.includes(userId);
        });

        // Populate other participant details
        const enrichedRooms = await Promise.all(userRooms.map(async room => {
            const otherUserIds = room.participants.filter(id => id !== userId);
            const otherUsers = await db.User.findAll({
                where: { id: otherUserIds },
                attributes: ['id', 'username', 'avatar', 'title']
            });

            return {
                ...room.toJSON(),
                otherUsers
            };
        }));

        return enrichedRooms;
    }

    /**
     * Get messages for a specific room
     */
    async getRoomMessages(roomId, limit = 50) {
        return await db.Message.findAll({
            where: { chatRoomId: roomId },
            order: [['createdAt', 'ASC']],
            include: [{ model: db.User, as: 'sender', attributes: ['id', 'username', 'avatar'] }]
        });
    }
}

module.exports = new ChatService();
