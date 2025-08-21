const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const WorkExperience = sequelize.define('WorkExperience', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  company: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  position: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  start_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  end_date: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  is_current: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  technologies_used: {
    type: DataTypes.JSONB,
    defaultValue: []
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
  tableName: 'profiles_workexperience',
  indexes: [
    {
      fields: ['user_id', 'start_date']
    }
  ],
  hooks: {
    beforeSave: (workExp) => {
      if (workExp.is_current && workExp.end_date) {
        workExp.end_date = null;
      }
    }
  }
});

module.exports = WorkExperience;
