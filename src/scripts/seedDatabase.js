const bcrypt = require('bcryptjs');
require('dotenv').config();

const { sequelize } = require('../config/database');
const { User, SkillCategory } = require('../models');

const seedDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to PostgreSQL');

    // Don't sync since tables already exist
    // await sequelize.sync({ force: true });
    // console.log('Database synchronized');

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@example.com',
      password: hashedPassword,
      first_name: 'Admin',
      last_name: 'User',
      bio: 'System Administrator',
      is_superuser: true,
      is_staff: true
    });

    const regularUser = await User.create({
      username: 'user',
      email: 'user@example.com',
      password: hashedPassword,
      first_name: 'Regular',
      last_name: 'User',
      bio: 'Regular user account for testing'
    });

    const skillCategories = await SkillCategory.bulkCreate([
      { name: 'Programming Languages', description: 'Programming and scripting languages' },
      { name: 'Frameworks & Libraries', description: 'Web frameworks and libraries' },
      { name: 'Databases', description: 'Database technologies' },
      { name: 'DevOps & Tools', description: 'Development operations and tools' },
      { name: 'Cloud Platforms', description: 'Cloud computing platforms' },
      { name: 'Design & UI/UX', description: 'Design and user experience tools' },
      { name: 'Mobile Development', description: 'Mobile app development technologies' },
      { name: 'Other Skills', description: 'Miscellaneous skills and technologies' }
    ]);

    console.log('Database seeded successfully!');
    console.log('Admin user created:', adminUser.email);
    console.log('Regular user created:', regularUser.email);
    console.log('Skill categories created:', skillCategories.length);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
