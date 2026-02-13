const bcrypt = require('bcrypt');
const db = require('../models');
const User = db.User;

exports.registerPage = (req, res) => {
    res.render('pages/register', { title: 'Register', error: null });
};

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.render('pages/register', { title: 'Register', error: 'Email already in use' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            username,
            email,
            password: hashedPassword,
            role: 'designer'
        });

        res.redirect('/login');
    } catch (error) {
        console.error(error);
        res.render('pages/register', { title: 'Register', error: 'Registration failed' });
    }
};

exports.loginPage = (req, res) => {
    res.render('pages/login', { title: 'Login', error: null });
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.render('pages/login', { title: 'Login', error: 'Invalid email or password' });
        }

        req.session.user = {
            id: user.id,
            username: user.username,
            role: user.role,
            avatar: user.avatar
        };

        res.redirect('/dashboard');
    } catch (error) {
        console.error(error);
        res.render('pages/login', { title: 'Login', error: 'Login failed' });
    }
};

exports.logout = (req, res) => {
    req.session.destroy(err => {
        if (err) console.error(err);
        res.redirect('/');
    });
};
