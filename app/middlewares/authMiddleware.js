exports.isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    res.redirect('/login');
};

exports.isDesigner = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'designer') {
        return next();
    }
    res.status(403).send('Access denied. Designers only.');
};

exports.isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'admin') {
        return next();
    }
    res.status(403).send('Access denied. Admin only.');
};
