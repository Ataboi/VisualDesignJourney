const db = require('../models');
const JobLead = db.JobLead;
const User = db.User;
const ChatService = require('../services/ChatService');
const SignalService = require('../services/SignalService');

exports.index = async (req, res) => {
    try {
        const jobs = await JobLead.findAll({
            include: [{ model: User, as: 'sender', attributes: ['username', 'id', 'avatar'] }],
            order: [['createdAt', 'DESC']]
        });
        res.render('jobs/index', { title: 'Job Board', jobs });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.createPage = (req, res) => {
    res.render('jobs/create', { title: 'Post a Job', error: null });
};

exports.create = async (req, res) => {
    try {
        const { title, description, budget, contact_email } = req.body;

        await JobLead.create({
            fromUserId: req.session.user.id,
            description: `**${title}**\n\n${description}`,
            budget_range: budget,
            status: 'pending'
        });

        res.redirect('/jobs');
    } catch (error) {
        console.error(error);
        res.render('jobs/create', { title: 'Post a Job', error: 'Failed to post job' });
    }
};

exports.passPage = async (req, res) => {
    try {
        const targetUser = await User.findByPk(req.params.userId);
        if (!targetUser) return res.status(404).send('User not found');

        res.render('jobs/pass', { title: `Pass Job to ${targetUser.username}`, targetUser, error: null });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.pass = async (req, res) => {
    try {
        const toUserId = req.params.userId;
        const fromUserId = req.session.user.id;
        const { title, description, budget } = req.body;

        // 1. Create Job Lead
        const job = await JobLead.create({
            fromUserId,
            toUserId,
            description: `**${title}**\n\n${description}`,
            budget_range: budget,
            status: 'pending'
        });

        // 2. Create/Find Chat Room
        const room = await ChatService.createRoom([fromUserId, parseInt(toUserId)], 'job');

        // 3. Send System Message
        const messageContent = `✨ **New Opportunity Shared**\n\nTitle: ${title}\nBudget: ${budget}\n\n[View Job Details](/jobs/${job.id})`;
        await ChatService.sendMessage(room.id, fromUserId, messageContent, true);

        // 4. Log Signal (Discovery)
        await SignalService.logSignal(fromUserId, 'job_passed', { jobId: job.id, toUserId });

        // 5. Redirect to Chat
        res.redirect(`/chat/${room.id}`);

    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.view = async (req, res) => {
    try {
        const job = await JobLead.findByPk(req.params.id, {
            include: [{ model: User, as: 'sender', attributes: ['username', 'id', 'avatar'] }]
        });

        if (!job) return res.status(404).send('Job not found');

        res.render('jobs/view', { title: 'Job Lead', job });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};
