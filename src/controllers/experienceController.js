const { WorkExperience } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const getWorkExperience = asyncHandler(async (req, res) => {
  // Get userId from res.locals (set by parent route middleware)
  const userId = res.locals.userId;

  const workExperience = await WorkExperience.findAll({
    where: { user_id: userId },
    order: [['start_date', 'DESC']]
  });

  res.json({
    success: true,
    data: workExperience
  });
});

const createWorkExperience = asyncHandler(async (req, res) => {
  const {
    company,
    position,
    description,
    startDate,
    endDate,
    isCurrent,
    technologiesUsed
  } = req.body;

  const workExp = await WorkExperience.create({
    user_id: req.user.id,
    company,
    position,
    description,
    start_date: startDate,
    end_date: isCurrent ? null : endDate,
    is_current: isCurrent,
    technologies_used: Array.isArray(technologiesUsed) ? technologiesUsed : []
  });

  res.status(201).json({
    success: true,
    data: workExp
  });
});

const updateWorkExperience = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  // Map camelCase to snake_case
  if (updateData.startDate !== undefined) {
    updateData.start_date = updateData.startDate;
    delete updateData.startDate;
  }
  if (updateData.endDate !== undefined) {
    updateData.end_date = updateData.endDate;
    delete updateData.endDate;
  }
  if (updateData.isCurrent !== undefined) {
    updateData.is_current = updateData.isCurrent;
    delete updateData.isCurrent;
  }
  if (updateData.technologiesUsed !== undefined) {
    updateData.technologies_used = updateData.technologiesUsed;
    delete updateData.technologiesUsed;
  }

  if (updateData.is_current && updateData.end_date) {
    updateData.end_date = null;
  }

  const workExp = await WorkExperience.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!workExp) {
    return res.status(404).json({ message: 'Work experience not found' });
  }

  await workExp.update(updateData);

  res.json({
    success: true,
    data: workExp
  });
});

const deleteWorkExperience = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const workExp = await WorkExperience.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!workExp) {
    return res.status(404).json({ message: 'Work experience not found' });
  }

  await workExp.destroy();

  res.json({
    success: true,
    message: 'Work experience deleted successfully'
  });
});

const toggleCurrentStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const workExp = await WorkExperience.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!workExp) {
    return res.status(404).json({ message: 'Work experience not found' });
  }

  workExp.is_current = !workExp.is_current;
  if (workExp.is_current) {
    workExp.end_date = null;
  }

  await workExp.save();

  res.json({
    success: true,
    data: workExp
  });
});

module.exports = {
  getWorkExperience,
  createWorkExperience,
  updateWorkExperience,
  deleteWorkExperience,
  toggleCurrentStatus
};
