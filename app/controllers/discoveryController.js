const db = require('../models');
const User = db.User;
const { Op } = require('sequelize');

exports.index = async (req, res) => {
    try {
        const { q } = req.query; // Query parameter for search

        let whereClause = {
            role: 'designer'
        };

        if (q) {
            whereClause[Op.or] = [
                { username: { [Op.like]: `%${q}%` } },
                { title: { [Op.like]: `%${q}%` } },
                // Searching JSON fields in SQLite with Sequelize can be tricky, simplified for now
                // In a real production DB (Postgres), we'd use JSON operators
                { location: { [Op.like]: `%${q}%` } }
            ];
        }

        const designers = await User.findAll({
            where: whereClause,
            attributes: ['id', 'username', 'title', 'avatar', 'skills', 'location']
        });

        res.render('discovery/index', { title: 'Discover Designers', designers, searchQuery: q });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};
