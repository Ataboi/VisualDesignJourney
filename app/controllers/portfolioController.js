const db = require('../models');
const Project = db.Project;
const User = db.User;

exports.createPage = (req, res) => {
    res.render('portfolio/upload', { title: 'Upload Project', error: null });
};

exports.create = async (req, res) => {
    try {
        if (!req.file) {
            return res.render('portfolio/upload', { title: 'Upload Project', error: 'Please upload an image' });
        }

        const { title, description, tags, visibility } = req.body;

        await Project.create({
            userId: req.session.user.id,
            title,
            description,
            images: [`/uploads/${req.file.filename}`],
            tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
            visibility: visibility || 'public'
        });

        res.redirect('/profile');
    } catch (error) {
        console.error(error);
        res.render('portfolio/upload', {
            title: 'Upload Project',
            error: 'Upload failed'
        });
    }
};

exports.view = async (req, res) => {
    try {
        const item = await Project.findByPk(req.params.id, {
            include: [{ model: User, as: 'designer', attributes: ['username', 'id', 'avatar'] }]
        });

        if (!item) return res.status(404).send('Project not found');

        res.render('portfolio/view', { title: item.title, project: item });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};
