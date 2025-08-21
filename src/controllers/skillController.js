const { Skill, SkillCategory } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const getSkillCategories = asyncHandler(async (req, res) => {
  const categories = await SkillCategory.findAll({
    order: [['name', 'ASC']]
  });

  res.json({
    success: true,
    data: categories
  });
});

const createSkillCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  const existingCategory = await SkillCategory.findOne({
    where: { name: name.toLowerCase() }
  });
  
  if (existingCategory) {
    return res.status(400).json({ message: 'Skill category already exists' });
  }

  const category = await SkillCategory.create({
    name: name.toLowerCase(),
    description
  });

  res.status(201).json({
    success: true,
    data: category
  });
});

const getUserSkills = asyncHandler(async (req, res) => {
  // Get userId from res.locals (set by parent route middleware)
  const userId = res.locals.userId;

  const skills = await Skill.findAll({
    where: { user_id: userId },
    include: [{ model: SkillCategory, as: 'category' }],
    order: [['category_id', 'ASC']]
  });

  res.json({
    success: true,
    data: skills
  });
});

const createSkill = asyncHandler(async (req, res) => {
  const { categoryId, skillsList } = req.body;

  const existingSkill = await Skill.findOne({
    where: {
      user_id: req.user.id,
      category_id: categoryId
    }
  });

  if (existingSkill) {
    return res.status(400).json({ message: 'Skill for this category already exists' });
  }

  const skill = await Skill.create({
    user_id: req.user.id,
    category_id: categoryId,
    skills_list: skillsList
  });

  const populatedSkill = await Skill.findByPk(skill.id, {
    include: [{ model: SkillCategory, as: 'category' }]
  });

  res.status(201).json({
    success: true,
    data: populatedSkill
  });
});

const updateSkill = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { skillsList } = req.body;

  const skill = await Skill.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!skill) {
    return res.status(404).json({ message: 'Skill not found' });
  }

  await skill.update({ skills_list: skillsList });

  const updatedSkill = await Skill.findByPk(skill.id, {
    include: [{ model: SkillCategory, as: 'category' }]
  });

  res.json({
    success: true,
    data: updatedSkill
  });
});

const deleteSkill = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const skill = await Skill.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!skill) {
    return res.status(404).json({ message: 'Skill not found' });
  }

  await skill.destroy();

  res.json({
    success: true,
    message: 'Skill deleted successfully'
  });
});

module.exports = {
  getSkillCategories,
  createSkillCategory,
  getUserSkills,
  createSkill,
  updateSkill,
  deleteSkill
};
