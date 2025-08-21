const bcrypt = require('bcryptjs');
require('dotenv').config();

const { sequelize } = require('./src/config/database');
const { User } = require('./src/models');

const debugPassword = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to PostgreSQL');

    // Find the existing user
    const user = await User.findOne({ 
      where: { 
        username: 'vishalchouhan' 
      } 
    });

    if (!user) {
      console.log('User not found');
      return;
    }

    console.log('Found user:', user.username, user.email);
    console.log('Stored password hash:', user.password);

    // Test password comparison
    const testPassword = 'Developer@098';
    console.log('Testing password:', testPassword);
    
    const isMatch = await user.comparePassword(testPassword);
    console.log('Password match:', isMatch);

    // Test manual comparison
    const manualMatch = await bcrypt.compare(testPassword, user.password);
    console.log('Manual comparison match:', manualMatch);

    // Test creating a new hash
    const salt = await bcrypt.genSalt(12);
    const newHash = await bcrypt.hash(testPassword, salt);
    console.log('New hash for same password:', newHash);
    
    const newMatch = await bcrypt.compare(testPassword, newHash);
    console.log('New hash comparison match:', newMatch);

    process.exit(0);
  } catch (error) {
    console.error('Error debugging password:', error);
    process.exit(1);
  }
};

debugPassword();
