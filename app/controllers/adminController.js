const db = require('../models');
const User = db.User;
const JobLead = db.JobLead;
const Project = db.Project;
const AdPlacement = db.AdPlacement;
const Message = db.Message;
const { Op } = require('sequelize');

exports.dashboard = async (req, res) => {
    try {
        // Signals (The Vibe Check)
        const oneDayAgo = new Date(new Date() - 24 * 60 * 60 * 1000);

        const activeDesigners = await User.count({
            where: { updatedAt: { [Op.gte]: oneDayAgo } }
        });

        const newJobs24h = await JobLead.count({
            where: { createdAt: { [Op.gte]: oneDayAgo } }
        });

        const messages24h = await Message.count({
            where: { createdAt: { [Op.gte]: oneDayAgo } }
        });

        // Ad Placements
        const adPlacements = await AdPlacement.findAll();

        res.render('admin/dashboard', {
            title: 'HQ',
            signals: {
                activeDesigners,
                newJobs24h,
                messages24h
            },
            adPlacements
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.toggleAd = async (req, res) => {
    try {
        const ad = await AdPlacement.findByPk(req.params.id);
        if (ad) {
            ad.enabled = !ad.enabled;
            await ad.save();
        }
        res.redirect('/admin');
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.users = async (req, res) => {
    try {
        const users = await User.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.render('admin/users', { title: 'User Management', users });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.toggleUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (user) {
            user.role = user.role === 'suspended' ? 'designer' : 'suspended';
            await user.save();
        }
        res.redirect('/admin/users');
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};
