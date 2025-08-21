const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  toggleProjectStatus
} = require('../controllers/projectController');

const router = express.Router();

const projectValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title is required and must be less than 200 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required'),
  body('role')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Role is required and must be less than 100 characters'),
  body('technologies')
    .optional()
    .isArray()
    .withMessage('Technologies must be an array'),
  body('projectUrl')
    .optional()
    .isURL()
    .withMessage('Please enter a valid project URL'),
  body('githubUrl')
    .optional()
    .isURL()
    .withMessage('Please enter a valid GitHub URL')
];

router.get('/', getProjects);
router.post('/', auth, projectValidation, createProject);
router.put('/:id', auth, projectValidation, updateProject);
router.delete('/:id', auth, deleteProject);
router.patch('/:id/toggle-status', auth, toggleProjectStatus);

module.exports = router;
