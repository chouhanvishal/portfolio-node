const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
  getWorkExperience,
  createWorkExperience,
  updateWorkExperience,
  deleteWorkExperience,
  toggleCurrentStatus
} = require('../controllers/experienceController');

const router = express.Router();

const experienceValidation = [
  body('company')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Company name is required and must be less than 200 characters'),
  body('position')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Position is required and must be less than 200 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required'),
  body('startDate')
    .isISO8601()
    .withMessage('Start date must be a valid date'),
  body('endDate')
    .optional()
    .isISO8601()
    .withMessage('End date must be a valid date'),
  body('isCurrent')
    .optional()
    .isBoolean()
    .withMessage('isCurrent must be a boolean'),
  body('technologiesUsed')
    .optional()
    .isArray()
    .withMessage('Technologies used must be an array')
];

router.get('/', getWorkExperience);
router.post('/', auth, experienceValidation, createWorkExperience);
router.put('/:id', auth, experienceValidation, updateWorkExperience);
router.delete('/:id', auth, deleteWorkExperience);
router.patch('/:id/toggle-current', auth, toggleCurrentStatus);

module.exports = router;
