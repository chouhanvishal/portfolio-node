const { Sequelize } = require('sequelize');
const config = require('./config');

// URL encode the password to handle special characters
const encodedPassword = encodeURIComponent(config.DB_PASSWORD);

// Create connection string
const connectionString = `postgresql://${config.DB_USER}:${encodedPassword}@${config.DB_HOST}:${config.DB_PORT}/${config.DB_NAME}`;

const sequelize = new Sequelize(connectionString, {
  logging: config.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  define: {
    timestamps: false,
    freezeTableName: true
  },
  dialectOptions: {
    ssl: false
  }
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL Connected successfully.');
    
    // Don't sync since tables already exist
    // await sequelize.sync({ alter: true });
    // console.log('Database synchronized.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
