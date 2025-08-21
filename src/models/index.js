const User = require('./User');
const SocialMediaLink = require('./SocialMediaLink');
const Project = require('./Project');
const SkillCategory = require('./SkillCategory');
const Skill = require('./Skill');
const WorkExperience = require('./WorkExperience');

// User associations
User.hasMany(SocialMediaLink, { foreignKey: 'user_id', as: 'socialLinks' });
User.hasMany(Project, { foreignKey: 'user_id', as: 'projects' });
User.hasMany(Skill, { foreignKey: 'user_id', as: 'skills' });
User.hasMany(WorkExperience, { foreignKey: 'user_id', as: 'workExperience' });

// SocialMediaLink associations
SocialMediaLink.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Project associations
Project.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// SkillCategory associations
SkillCategory.hasMany(Skill, { foreignKey: 'category_id', as: 'skills' });

// Skill associations
Skill.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Skill.belongsTo(SkillCategory, { foreignKey: 'category_id', as: 'category' });

// WorkExperience associations
WorkExperience.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = {
  User,
  SocialMediaLink,
  Project,
  SkillCategory,
  Skill,
  WorkExperience
};
