const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

const testAPI = async () => {
  try {
    console.log('Testing Profile Backend API (PostgreSQL)...\n');

    const healthCheck = await axios.get('http://localhost:5000/health');
    console.log('✅ Health Check:', healthCheck.data.message);

    const categories = await axios.get(`${BASE_URL}/skills/categories`);
    console.log('✅ Skill Categories:', categories.data.data.length, 'categories found');

    console.log('\n🎉 API is working correctly with PostgreSQL!');
    console.log('\nAvailable endpoints:');
    console.log('- GET  /health');
    console.log('- GET  /api/skills/categories');
    console.log('- POST /api/auth/register');
    console.log('- POST /api/auth/login');
    console.log('- GET  /api/profile/:userId');
    console.log('- GET  /api/projects/:userId');
    console.log('- GET  /api/skills/:userId');
    console.log('- GET  /api/experience/:userId');

    console.log('\n📊 Database: PostgreSQL with Sequelize ORM');
    console.log('🔐 Authentication: JWT + bcrypt');
    console.log('📁 File Uploads: Multer with organized directories');

  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Server is not running. Please start the server with: npm run dev');
    } else {
      console.log('❌ API Error:', error.message);
    }
  }
};

testAPI();
