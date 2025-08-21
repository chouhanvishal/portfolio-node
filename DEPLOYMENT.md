# Deployment Guide for Profile Backend

## Option 1: Deploy on Railway (Recommended)

### Prerequisites
- GitHub account
- Railway account (railway.app)

### Steps

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

2. **Connect to Railway**
   - Go to [railway.app](https://railway.app)
   - Sign in with GitHub
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Set Environment Variables**
   In Railway dashboard, go to Variables tab and set:
   ```
   NODE_ENV=production
   DB_HOST=your_production_db_host
   DB_PORT=5432
   DB_NAME=your_production_db_name
   DB_USER=your_production_db_user
   DB_PASSWORD=your_production_db_password
   DB_DIALECT=postgres
   JWT_SECRET=your_secure_jwt_secret
   JWT_EXPIRE=7d
   CORS_ORIGIN=https://your-frontend-domain.com
   ```

4. **Deploy**
   - Railway will automatically detect your Node.js app
   - It will run `npm install` and `npm start`
   - Your app will be available at the provided URL

## Option 2: Deploy on Render

### Steps

1. **Push to GitHub** (same as above)

2. **Connect to Render**
   - Go to [render.com](https://render.com)
   - Sign in with GitHub
   - Click "New +" → "Web Service"
   - Connect your repository

3. **Configure Service**
   - **Name**: profile-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid)

4. **Set Environment Variables** (same as Railway)

5. **Deploy**

## Option 3: Deploy on Heroku

### Steps

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set DB_HOST=your_db_host
   # ... set all other variables
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

## Important Notes

### Database
- You'll need a production PostgreSQL database
- Options: Railway Postgres, Render Postgres, Heroku Postgres, AWS RDS

### File Storage
- Current setup uses local file storage (`uploads/` folder)
- For production, consider:
  - AWS S3
  - Cloudinary
  - Railway/Heroku file storage

### Environment Variables
- Never commit `.env` files to Git
- Use the platform's environment variable system
- Generate strong JWT secrets

### CORS
- Update `CORS_ORIGIN` to your frontend domain
- Remove `localhost` origins in production

## Frontend Updates

After deploying, update your frontend environment variables:

```env
VITE_API_BASE_URL=https://your-backend-url.railway.app
```

## Health Check

Your deployed app will have a health check endpoint:
- Railway: Automatically configured
- Render: Set health check path to `/health`
- Heroku: Add health check addon

## Monitoring

- Railway: Built-in logs and metrics
- Render: Logs and basic monitoring
- Heroku: Logs, metrics, and addons
