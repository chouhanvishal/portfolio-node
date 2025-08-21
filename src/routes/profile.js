const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const { uploadProfilePhoto } = require('../middleware/upload');
const {
  getUserProfile,
  getProfilePhoto,
  updateProfilePhoto,
  createSocialMediaLink,
  updateSocialMediaLink,
  deleteSocialMediaLink
} = require('../controllers/profileController');

const router = express.Router();

const socialMediaValidation = [
  body('platform')
    .isIn([
      'instagram', 'github', 'linkedin', 'whatsapp', 'telegram',
      'twitter', 'facebook', 'youtube', 'naukari', 'resume',
      'portfolio', 'website', 'email', 'phone'
    ])
    .withMessage('Invalid platform'),
    body('url')
    .isURL()
    .withMessage('Please enter a valid URL')
];

router.get('/', getUserProfile);
router.get('/photo', getProfilePhoto);
router.patch('/photo', auth, uploadProfilePhoto, updateProfilePhoto);
router.put('/photo', auth, uploadProfilePhoto, updateProfilePhoto);

router.post('/social-links', auth, socialMediaValidation, createSocialMediaLink);
router.put('/social-links/:id', auth, socialMediaValidation, updateSocialMediaLink);
router.delete('/social-links/:id', auth, deleteSocialMediaLink);

module.exports = router;
