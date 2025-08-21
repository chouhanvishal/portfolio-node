const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const SkillCategory = sequelize.define('SkillCategory', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'profiles_skillcategory',
  timestamps: false,
  indexes: [
    {
      fields: ['name']
    }
  ]
});

module.exports = SkillCategory;
