const db = require('../models');
const User = db.User;
const Project = db.Project;
const SignalService = require('../services/SignalService');

exports.myProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.session.user.id, {
            include: [{ model: Project, as: 'projects' }]
        });
        res.render('profile/view', { title: 'My Profile', profileUser: user, isOwner: true });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.viewProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            include: [{ model: Project, as: 'projects', where: { visibility: 'public' }, required: false }]
        });

        if (!user) return res.status(404).send('User not found');

        // Check if the viewer is the owner
        const isOwner = req.session.user && req.session.user.id === user.id;

        res.render('profile/view', { title: user.username, profileUser: user, isOwner });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.editPage = async (req, res) => {
    try {
        const user = await User.findByPk(req.session.user.id);
        res.render('profile/edit', { title: 'Edit Profile', user, error: null });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.update = async (req, res) => {
    try {
        const { bio, title, location, skills } = req.body;
        const user = await User.findByPk(req.session.user.id);

        // Process skills tag list
        const skillsArray = skills ? skills.split(',').map(s => s.trim()) : [];

        await user.update({
            bio,
            title,
            location,
            skills: skillsArray
        });

        // Log Signal (Discovery)
        await SignalService.logSignal(user.id, 'profile_updated', { fields: Object.keys(req.body) });

        res.redirect('/profile');
    } catch (error) {
        console.error(error);
        res.render('profile/edit', { title: 'Edit Profile', user: req.body, error: 'Update failed' });
    }
};
