const { Project } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const getProjects = asyncHandler(async (req, res) => {
  // Get userId from res.locals (set by parent route middleware)
  const userId = res.locals.userId;
  
  const projects = await Project.findAll({ 
    where: { user_id: userId, is_active: true },
    order: [['created_at', 'DESC']]
  });

  res.json({
    success: true,
    data: projects
  });
});

const createProject = asyncHandler(async (req, res) => {
  const { title, description, role, technologies, projectUrl, githubUrl } = req.body;

  const project = await Project.create({
    user_id: req.user.id,
    title,
    description,
    role,
    technologies: Array.isArray(technologies) ? technologies : [],
    project_url: projectUrl,
    github_url: githubUrl
  });

  res.status(201).json({
    success: true,
    data: project
  });
});

const updateProject = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  // Map camelCase to snake_case
  if (updateData.projectUrl !== undefined) {
    updateData.project_url = updateData.projectUrl;
    delete updateData.projectUrl;
  }
  if (updateData.githubUrl !== undefined) {
    updateData.github_url = updateData.githubUrl;
    delete updateData.githubUrl;
  }

  const project = await Project.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  await project.update(updateData);

  res.json({
    success: true,
    data: project
  });
});

const deleteProject = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const project = await Project.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  await project.destroy();

  res.json({
    success: true,
    message: 'Project deleted successfully'
  });
});

const toggleProjectStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const project = await Project.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  project.is_active = !project.is_active;
  await project.save();

  res.json({
    success: true,
    data: project
  });
});

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  toggleProjectStatus
};
