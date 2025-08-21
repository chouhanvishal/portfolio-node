# Profile Backend Node.js

A comprehensive Node.js backend API for profile management system, built with Express.js and MongoDB.

## Features

- **User Authentication**: JWT-based authentication with bcrypt password hashing
- **Profile Management**: Complete user profile with bio, photo, and personal information
- **Social Media Links**: Manage multiple social media platforms
- **Projects**: Track and showcase user projects with technologies and URLs
- **Skills**: Categorized skills management system
- **Work Experience**: Professional experience tracking with company details
- **File Uploads**: Profile photo and resume upload support
- **Admin Panel**: Administrative functions for skill categories
- **Security**: Rate limiting, CORS, helmet, input validation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT + bcryptjs
- **File Upload**: Multer
- **Validation**: express-validator
- **Security**: helmet, cors, express-rate-limit
- **Logging**: morgan

## Project Structure

```
src/
├── config/          # Configuration files
├── controllers/     # Route controllers
├── middleware/      # Custom middleware
├── models/          # Mongoose models
├── routes/          # API routes
├── utils/           # Utility functions
└── server.js        # Main server file
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp env.example .env
   ```

4. Configure environment variables in `.env`

5. Start the server:
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## Environment Variables

```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=profile_backend
DB_USER=postgres
DB_PASSWORD=your_password
DB_DIALECT=postgres
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
CORS_ORIGIN=http://localhost:3000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (authenticated)
- `PUT /api/auth/profile` - Update user profile (authenticated)

### Profile
- `GET /api/profile/:userId` - Get public user profile
- `PUT /api/profile/photo` - Update profile photo (authenticated)
- `POST /api/profile/social-links` - Create social media link (authenticated)
- `PUT /api/profile/social-links/:id` - Update social media link (authenticated)
- `DELETE /api/profile/social-links/:id` - Delete social media link (authenticated)

### Projects
- `GET /api/projects/:userId` - Get user projects
- `POST /api/projects` - Create project (authenticated)
- `PUT /api/projects/:id` - Update project (authenticated)
- `DELETE /api/projects/:id` - Delete project (authenticated)
- `PATCH /api/projects/:id/toggle-status` - Toggle project status (authenticated)

### Skills
- `GET /api/skills/categories` - Get skill categories
- `POST /api/skills/categories` - Create skill category (admin only)
- `GET /api/skills/:userId` - Get user skills
- `POST /api/skills` - Create skill (authenticated)
- `PUT /api/skills/:id` - Update skill (authenticated)
- `DELETE /api/skills/:id` - Delete skill (authenticated)

### Work Experience
- `GET /api/experience/:userId` - Get user work experience
- `POST /api/experience` - Create work experience (authenticated)
- `PUT /api/experience/:id` - Update work experience (authenticated)
- `DELETE /api/experience/:id` - Delete work experience (authenticated)
- `PATCH /api/experience/:id/toggle-current` - Toggle current job status (authenticated)

## Database Models

- **User** (`users_customuser`): User accounts with authentication (Django AbstractUser + custom fields)
- **SocialMediaLink** (`profiles_socialmedialink`): Social media platform links
- **Project** (`profiles_project`): User projects and portfolios
- **SkillCategory** (`profiles_skillcategory`): Skill categorization system
- **Skill** (`profiles_skill`): User skills by category
- **WorkExperience** (`profiles_workexperience`): Professional work history

## Security Features

- JWT token authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation and sanitization
- File upload restrictions

## File Upload

- Profile photos: JPEG, PNG, GIF, WebP
- Resumes: PDF, DOC, DOCX
- Maximum file size: 5MB
- Organized upload directories

## Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Run tests (when implemented)
npm test

# Build for production
npm run build
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Configure MongoDB connection string
3. Set strong JWT secret
4. Configure CORS origins
5. Set up reverse proxy (nginx)
6. Use PM2 or similar process manager

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

ISC License
