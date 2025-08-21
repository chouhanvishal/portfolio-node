const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Skill = sequelize.define('Skill', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  skills_list: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users_customuser',
      key: 'id'
    }
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'profiles_skillcategory',
      key: 'id'
    }
  }
}, {
  tableName: 'profiles_skill',
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'category_id']
    },
    {
      fields: ['category_id']
    }
  ]
});

Skill.prototype.getSkillsList = function() {
  return this.skills_list.split(',').map(skill => skill.trim()).filter(skill => skill);
};

module.exports = Skill;
