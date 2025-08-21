const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  role: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  technologies: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  project_url: {
    type: DataTypes.STRING,
    allowNull: true
  },
  github_url: {
    type: DataTypes.STRING,
    allowNull: true
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users_customuser',
      key: 'id'
    }
  }
}, {
  tableName: 'profiles_project',
  indexes: [
    {
      fields: ['user_id', 'created_at']
    }
  ]
});

module.exports = Project;
