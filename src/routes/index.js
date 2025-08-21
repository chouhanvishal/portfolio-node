const express = require('express');
const authRoutes = require('./auth');
const profileRoutes = require('./profile');
const projectRoutes = require('./projects');
const skillRoutes = require('./skills');
const experienceRoutes = require('./experience');

const router = express.Router();

router.use('/auth', authRoutes);

// Create a middleware to pass userId to child routers
router.use('/users/:userId/*', (req, res, next) => {
  // Store userId in res.locals so child routers can access it
  res.locals.userId = req.params.userId;
  next();
});

router.use('/users/:userId/profile', profileRoutes);
router.use('/users/:userId/projects', projectRoutes);
router.use('/users/:userId/skills', skillRoutes);
router.use('/users/:userId/experience', experienceRoutes);

module.exports = router;
