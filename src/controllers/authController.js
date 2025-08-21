const { User } = require('../models');
const { Op } = require('sequelize');
const generateToken = require('../utils/generateToken');
const asyncHandler = require('../utils/asyncHandler');

const register = asyncHandler(async (req, res) => {
  const { username, email, password, firstName, lastName, bio } = req.body;

  if (!username || !email || !password || !firstName || !lastName) {
    return res.status(400).json({ message: 'Username, email, password, firstName, and lastName are required' });
  }

  const userExists = await User.findOne({ 
    where: { 
      [Op.or]: [{ email }, { username }] 
    } 
  });
  
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const user = await User.create({
    username,
    email,
    password,
    first_name: firstName,
    last_name: lastName,
    bio: bio || ''
  });

  const token = generateToken(user.id);

  res.status(201).json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      bio: user.bio,
      profilePhoto: user.profile_photo,
      isAdmin: user.is_superuser
    },
    token
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, username, password } = req.body;

  if ((!email && !username) || !password) {
    return res.status(400).json({ message: 'Email/username and password are required' });
  }

  const whereClause = email ? { email } : { username };
  const user = await User.findOne({ where: whereClause });
  
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  if (!user.is_active) {
    return res.status(401).json({ message: 'Account is deactivated' });
  }

  const token = generateToken(user.id);

  res.json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      bio: user.bio,
      profilePhoto: user.profile_photo,
      isAdmin: user.is_superuser
    },
    token
  });
});

const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.user.id);
  res.json({
    success: true,
    user
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const { firstName, lastName, bio } = req.body;
  
  const user = await User.findByPk(req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  await user.update({ 
    first_name: firstName, 
    last_name: lastName, 
    bio 
  });

  res.json({
    success: true,
    user
  });
});

module.exports = {
  register,
  login,
  getProfile,
  updateProfile
};
