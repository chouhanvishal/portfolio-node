# Migration Guide: Django to Node.js

This guide helps you migrate from the Django backend to this Node.js backend.

## Key Differences

### Database
- **Django**: SQLite/PostgreSQL with Django ORM
- **Node.js**: MongoDB with Mongoose ODM

### Authentication
- **Django**: Django REST Framework tokens
- **Node.js**: JWT tokens with bcrypt password hashing

### File Structure
- **Django**: Apps-based structure (users, profiles)
- **Node.js**: Feature-based structure (models, controllers, routes)

## Data Migration

### 1. Export Django Data
```bash
# In Django project
python manage.py dumpdata > django_data.json
```

### 2. Convert Data Format
The data structure is similar, but you'll need to:
- Convert Django model IDs to MongoDB ObjectIds
- Adjust date formats if needed
- Map Django user fields to Node.js user fields

### 3. Import to MongoDB
```bash
# Use MongoDB tools or scripts to import data
mongoimport --db profile_backend --collection users --file users.json
```

## API Endpoint Mapping

| Django Endpoint | Node.js Endpoint | Method | Notes |
|----------------|------------------|---------|-------|
| `/api/users/` | `/api/auth/register` | POST | User registration |
| `/api/users/login/` | `/api/auth/login` | POST | User login |
| `/api/profiles/<id>/` | `/api/profile/<userId>` | GET | Get user profile |
| `/api/social-links/` | `/api/profile/social-links` | POST | Create social link |
| `/api/projects/` | `/api/projects` | POST | Create project |
| `/api/skills/` | `/api/skills` | POST | Create skill |
| `/api/work-experience/` | `/api/experience` | POST | Create experience |

## Environment Setup

### Django (.env)
```env
SECRET_KEY=your-django-secret
DEBUG=True
DATABASE_URL=postgresql://...
```

### Node.js (.env)
```env
JWT_SECRET=your-jwt-secret
MONGODB_URI=mongodb://localhost:27017/profile_backend
NODE_ENV=development
```

## Testing the Migration

1. Start the Node.js server:
   ```bash
   npm run dev
   ```

2. Test endpoints:
   ```bash
   node test-api.js
   ```

3. Verify data integrity:
   - Check user authentication
   - Verify profile data
   - Test file uploads
   - Confirm API responses match

## Common Issues

### CORS
- Django: `django-cors-headers`
- Node.js: `cors` middleware

### File Uploads
- Django: `Pillow` for images
- Node.js: `multer` for all file types

### Validation
- Django: Django forms and serializers
- Node.js: `express-validator`

## Performance Considerations

- MongoDB indexing on frequently queried fields
- JWT token expiration and refresh strategy
- File upload size limits and storage optimization
- Rate limiting for API endpoints

## Security

- JWT secret strength
- Password hashing rounds
- CORS configuration
- Rate limiting
- Input validation and sanitization
