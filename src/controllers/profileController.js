const { User, SocialMediaLink, Project, Skill, WorkExperience, SkillCategory } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const getUserProfile = asyncHandler(async (req, res) => {
  // Get userId from res.locals (set by parent route middleware)
  const userId = res.locals.userId;
  console.log('res.locals.userId:', userId);
  console.log('Looking for user with ID:', userId);
  const user = await User.findByPk(userId);
  console.log('User found:', user ? 'Yes' : 'No');
  if (user) {
    console.log('User is_active:', user.is_active);
  }
  
  if (!user || !user.is_active) {
    return res.status(404).json({ message: 'User not found' });
  }

  const [socialLinks, projects, skills, workExperience] = await Promise.all([
    SocialMediaLink.findAll({ 
      where: { user_id: userId, is_active: true } 
    }),
    Project.findAll({ 
      where: { user_id: userId, is_active: true },
      order: [['created_at', 'DESC']]
    }),
    Skill.findAll({ 
      where: { user_id: userId },
      include: [{ model: SkillCategory, as: 'category' }],
      order: [['category_id', 'ASC']]
    }),
    WorkExperience.findAll({ 
      where: { user_id: userId },
      order: [['start_date', 'DESC']]
    })
  ]);

  // Convert skills_list from string to array for each skill
  const skillsWithArray = skills.map(skill => ({
    ...skill.toJSON(),
    skills_list: skill.getSkillsList()
  }));

  res.json({
    success: true,
    user,
    social_links: socialLinks,
    projects,
    skills: skillsWithArray,
    work_experience: workExperience
  });
});

const getProfilePhoto = asyncHandler(async (req, res) => {
  const userId = res.locals.userId;
  const user = await User.findByPk(userId);
  
  if (!user || !user.is_active) {
    return res.status(404).json({ message: 'User not found' });
  }

  if (!user.profile_photo) {
    return res.status(404).json({ message: 'Profile photo not found' });
  }

  res.json({
    success: true,
    profilePhoto: user.profile_photo
  });
});

const updateProfilePhoto = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const photoPath = req.file.path.replace(/\\/g, '/');
  const userId = res.locals.userId;
  
  const user = await User.findByPk(userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  // Convert uploads path to media path for frontend
  const mediaPath = photoPath.replace('uploads/', '/media/');
  await user.update({ profile_photo: mediaPath });

  res.json({
    success: true,
    profilePhoto: mediaPath
  });
});

const createSocialMediaLink = asyncHandler(async (req, res) => {
  const { platform, url } = req.body;
  
  const existingLink = await SocialMediaLink.findOne({
    where: {
      user_id: req.user.id,
      platform: platform.toLowerCase()
    }
  });

  if (existingLink) {
    return res.status(400).json({ message: 'Social media link for this platform already exists' });
  }

  const socialLink = await SocialMediaLink.create({
    user_id: req.user.id,
    platform: platform.toLowerCase(),
    url
  });

  res.status(201).json({
    success: true,
    socialLink
  });
});

const updateSocialMediaLink = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { platform, url, isActive } = req.body;

  const socialLink = await SocialMediaLink.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!socialLink) {
    return res.status(404).json({ message: 'Social media link not found' });
  }

  await socialLink.update({ 
    platform: platform?.toLowerCase(), 
    url, 
    is_active: isActive 
  });

  res.json({
    success: true,
    socialLink
  });
});

const deleteSocialMediaLink = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const socialLink = await SocialMediaLink.findOne({
    where: { id, user_id: req.user.id }
  });

  if (!socialLink) {
    return res.status(404).json({ message: 'Social media link not found' });
  }

  await socialLink.destroy();

  res.json({
    success: true,
    message: 'Social media link deleted successfully'
  });
});

module.exports = {
  getUserProfile,
  getProfilePhoto,
  updateProfilePhoto,
  createSocialMediaLink,
  updateSocialMediaLink,
  deleteSocialMediaLink
};
