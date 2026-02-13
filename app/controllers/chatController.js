const ChatService = require('../services/ChatService');
const SignalService = require('../services/SignalService');
const db = require('../models');
const User = db.User;

exports.index = async (req, res) => {
    try {
        const chats = await ChatService.getRecentChats(req.session.user.id);
        res.render('chat/index', {
            title: 'Messages',
            chats,
            activeChat: null
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.chatRoom = async (req, res) => {
    try {
        const roomId = req.params.id;
        const chats = await ChatService.getRecentChats(req.session.user.id);
        const activeChat = chats.find(c => c.id == roomId);

        if (!activeChat) {
            return res.redirect('/chat');
        }

        const messages = await ChatService.getRoomMessages(roomId);

        res.render('chat/index', {
            title: 'Messages',
            chats,
            activeChat,
            messages
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.createPrivateChat = async (req, res) => {
    try {
        const targetUserId = parseInt(req.params.userId);
        const currentUserId = req.session.user.id;

        if (targetUserId === currentUserId) {
            return res.redirect('/chat');
        }

        const room = await ChatService.createRoom([currentUserId, targetUserId], 'private');

        // Log Signal (Discovery)
        // Only log if it's a new interaction or meaningful (for now, log all attempts to start)
        await SignalService.logSignal(currentUserId, 'chat_started', { targetUserId });

        res.redirect(`/chat/${room.id}`);
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};
