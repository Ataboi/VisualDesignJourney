const express = require('express');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const dotenv = require('dotenv');
const morgan = require('morgan');

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Database setup (Sequelize)
const db = require('./app/models');

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Session setup
app.use(session({
    store: new SQLiteStore({ dir: './' }),
    secret: process.env.SESSION_SECRET || 'visual_design_journey_secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 } // 1 week
}));

// Global variables for views
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

// Ad Middleware
const adMiddleware = require('./app/middlewares/adMiddleware');
app.use(adMiddleware);

// Routes
const authRoutes = require('./routes/authRoutes');
const { isAuthenticated } = require('./app/middlewares/authMiddleware');

app.use('/', authRoutes);

app.get('/', (req, res) => {
    res.render('pages/index', { title: 'Home' });
});

// app.get('/dashboard', isAuthenticated, (req, res) => {
//     res.render('pages/dashboard', { title: 'Dashboard' });
// });

// Socket.io connection
// Socket.io connection
require('./sockets/chatSocket')(io);

// App Routes
const appRoutes = require('./routes/web');
app.use('/', appRoutes);

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

const PORT = process.env.PORT || 3000;

// Sync database and start server
db.sequelize.sync().then(() => {
    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch(err => {
    console.error('Unable to connect to the database:', err);
});

module.exports = app;
