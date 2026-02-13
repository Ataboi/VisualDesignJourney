const ChatService = require('../app/services/ChatService');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        // Join a specific chat room
        socket.on('join_room', (roomId) => {
            socket.join(`room_${roomId}`);
            console.log(`User ${socket.id} joined room_${roomId}`);
        });

        // Handle sending messages
        socket.on('send_message', async (data) => {
            const { roomId, senderId, content } = data;

            try {
                // Save to DB via Service
                const message = await ChatService.sendMessage(roomId, senderId, content);

                // Fetch sender details to broadcast back
                const messageWithSender = await message.reload({
                    include: ['sender']
                });

                // Broadcast to everyone in the room (including sender for confirmation)
                io.to(`room_${roomId}`).emit('receive_message', messageWithSender);

            } catch (error) {
                console.error('Message send error:', error);
            }
        });

        // Typing indicator
        socket.on('typing', (data) => {
            socket.to(`room_${data.roomId}`).emit('display_typing', data);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
};
