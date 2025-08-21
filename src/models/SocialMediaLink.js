const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const SocialMediaLink = sequelize.define('SocialMediaLink', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  platform: {
    type: DataTypes.ENUM(
      'instagram', 'github', 'linkedin', 'whatsapp', 'telegram',
      'twitter', 'facebook', 'youtube', 'naukari', 'resume',
      'portfolio', 'website', 'email', 'phone'
    ),
    allowNull: false
  },
  url: {
    type: DataTypes.STRING,
    allowNull: false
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
  tableName: 'profiles_socialmedialink',
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'platform']
    }
  ]
});

module.exports = SocialMediaLink;
