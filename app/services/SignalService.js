const db = require('../models');

class SignalService {
    async logSignal(userId, type, metadata = {}) {
        try {
            await db.DiscoverySignal.create({
                userId,
                type,
                metadata
            });
            console.log(`Signal logged: ${type} for User ${userId}`);
        } catch (error) {
            console.error('Signal Logging Error:', error);
            // Non-blocking: We don't want to stop the main flow if logging fails
        }
    }
}

module.exports = new SignalService();
