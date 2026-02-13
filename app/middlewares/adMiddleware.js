const db = require('../models');

module.exports = async (req, res, next) => {
    try {
        // Fetch all enabled ads
        const placements = await db.AdPlacement.findAll({
            where: { enabled: true }
        });

        // Convert to object keyed by location for easy access in views
        // e.g. ads.landing_hero
        const ads = {};
        placements.forEach(p => {
            ads[p.location] = p.code_snippet;
        });

        res.locals.ads = ads;
        next();
    } catch (error) {
        console.error('Ad Middleware Error:', error);
        // Don't crash app if ads fail
        res.locals.ads = {};
        next();
    }
};
