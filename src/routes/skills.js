const express = require('express');
const { body } = require('express-validator');
const { auth, adminAuth } = require('../middleware/auth');
const {
  getSkillCategories,
  createSkillCategory,
  getUserSkills,
  createSkill,
  updateSkill,
  deleteSkill
} = require('../controllers/skillController');

const router = express.Router();

const skillCategoryValidation = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Name is required and must be less than 100 characters'),
  body('description')
    .optional()
    .trim()
];

const skillValidation = [
  body('categoryId')
    .isInt()
    .withMessage('Valid category ID is required'),
  body('skillsList')
    .trim()
    .notEmpty()
    .withMessage('Skills list is required')
];

router.get('/categories', getSkillCategories);
router.post('/categories', adminAuth, skillCategoryValidation, createSkillCategory);

router.get('/', getUserSkills);
router.post('/', auth, skillValidation, createSkill);
router.put('/:id', auth, skillValidation, updateSkill);
router.delete('/:id', auth, deleteSkill);

module.exports = router;
