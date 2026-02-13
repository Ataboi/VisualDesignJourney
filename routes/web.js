const express = require('express');
const router = express.Router();
const profileController = require('../app/controllers/profileController');
const portfolioController = require('../app/controllers/portfolioController');
const { isAuthenticated } = require('../app/middlewares/authMiddleware');
const upload = require('../app/middlewares/uploadMiddleware');

// Dashboard (Micro Discovery)
const dashboardController = require('../app/controllers/dashboardController');
router.get('/dashboard', isAuthenticated, dashboardController.index);

// Profile Routes
router.get('/profile', isAuthenticated, profileController.myProfile);
router.get('/profile/edit', isAuthenticated, profileController.editPage);
router.post('/profile/edit', isAuthenticated, profileController.update);
router.get('/user/:id', profileController.viewProfile);

// Portfolio Routes
router.get('/portfolio/upload', isAuthenticated, portfolioController.createPage);
router.post('/portfolio/upload', isAuthenticated, upload.single('image'), portfolioController.create);
router.get('/project/:id', portfolioController.view);

// Job Routes
const jobController = require('../app/controllers/jobController');
router.get('/jobs', isAuthenticated, jobController.index);
router.get('/jobs/create', isAuthenticated, jobController.createPage);
router.post('/jobs/create', isAuthenticated, jobController.create);
router.get('/jobs/pass/:userId', isAuthenticated, jobController.passPage);
router.post('/jobs/pass/:userId', isAuthenticated, jobController.pass);
router.get('/jobs/:id', isAuthenticated, jobController.view);

// Discovery Routes
const discoveryController = require('../app/controllers/discoveryController');
router.get('/discovery', isAuthenticated, discoveryController.index);

// Chat Routes
const chatController = require('../app/controllers/chatController');
router.get('/chat', isAuthenticated, chatController.index);
router.get('/chat/start/:userId', isAuthenticated, chatController.createPrivateChat);
router.get('/chat/:id', isAuthenticated, chatController.chatRoom);

// Admin Routes
const adminController = require('../app/controllers/adminController');
const { isAdmin } = require('../app/middlewares/authMiddleware');
router.get('/admin', isAuthenticated, isAdmin, adminController.dashboard);
router.post('/admin/ads/toggle/:id', isAuthenticated, isAdmin, adminController.toggleAd);
router.get('/admin/users', isAuthenticated, isAdmin, adminController.users);
router.post('/admin/user/toggle/:id', isAuthenticated, isAdmin, adminController.toggleUser);

module.exports = router;
