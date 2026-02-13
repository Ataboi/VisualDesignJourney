const db = require('../models');
const User = db.User;
const JobLead = db.JobLead;
const { Op } = require('sequelize');

exports.index = async (req, res) => {
    try {
        // Micro Discovery Logic (The "Quiet Signals")

        // 1. Recently Active Designers (Last 48 hours for Sidebar)
        const recentActivity = await User.findAll({
            where: {
                role: 'designer',
                id: { [Op.ne]: req.session.user.id } // Exclude self
            },
            order: [['updatedAt', 'DESC']],
            limit: 5,
            attributes: ['id', 'username', 'title', 'avatar']
        });

        // 2. People Passing Jobs (Recent Job Leads for Sidebar)
        const recentJobs = await JobLead.findAll({
            include: [{
                model: User,
                as: 'sender',
                attributes: ['id', 'username', 'avatar']
            }],
            order: [['createdAt', 'DESC']],
            limit: 5
        });

        // Filter unique senders from jobs
        const jobPassers = [];
        const seenPassers = new Set();

        recentJobs.forEach(job => {
            if (job.sender && job.sender.id !== req.session.user.id && !seenPassers.has(job.sender.id)) {
                seenPassers.add(job.sender.id);
                jobPassers.push(job.sender);
            }
        });

        // 3. Editorial Block: Quiet Work (Designers active but not in chats/jobs)
        // For simplicity, just recent profile updates that aren't in the other lists
        // We collect IDs to exclude
        const excludeIds = [req.session.user.id];
        recentActivity.forEach(u => excludeIds.push(u.id));
        jobPassers.forEach(u => excludeIds.push(u.id));

        const quietWork = await User.findAll({
            where: {
                role: 'designer',
                id: { [Op.notIn]: excludeIds }
            },
            order: [['updatedAt', 'DESC']],
            limit: 4,
            attributes: ['id', 'username', 'title', 'avatar']
        });

        res.render('pages/dashboard', {
            title: 'Dashboard',
            signals: {
                recentActivity,
                jobPassers,
                quietWork
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};
