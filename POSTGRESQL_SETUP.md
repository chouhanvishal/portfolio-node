# PostgreSQL Setup Guide

This guide helps you set up PostgreSQL for the Profile Backend Node.js application.

## Prerequisites

- PostgreSQL installed on your system
- Node.js and npm installed
- Basic knowledge of PostgreSQL commands

## Installation

### Ubuntu/Debian
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

### macOS (using Homebrew)
```bash
brew install postgresql
brew services start postgresql
```

### Windows
Download and install from [PostgreSQL official website](https://www.postgresql.org/download/windows/)

## Initial Setup

### 1. Start PostgreSQL Service
```bash
# Ubuntu/Debian
sudo systemctl start postgresql
sudo systemctl enable postgresql

# macOS
brew services start postgresql
```

### 2. Access PostgreSQL
```bash
sudo -u postgres psql
```

### 3. Create Database and User
```sql
-- Create database
CREATE DATABASE profile_backend;

-- Create user (replace 'your_password' with a secure password)
CREATE USER profile_user WITH PASSWORD 'your_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE profile_backend TO profile_user;

-- Exit PostgreSQL
\q
```

### 4. Test Connection
```bash
psql -h localhost -U profile_user -d profile_backend
```

## Environment Configuration

### 1. Copy Environment File
```bash
cp env.example .env
```

### 2. Update .env File
```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=profile_backend
DB_USER=profile_user
DB_PASSWORD=your_password
DB_DIALECT=postgres
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
CORS_ORIGIN=http://localhost:3000
```

## Database Schema

The application will automatically create the following tables:

- `users` - User accounts and profiles
- `social_media_links` - Social media platform links
- `projects` - User projects and portfolios
- `skill_categories` - Skill categorization system
- `skills` - User skills by category
- `work_experiences` - Professional work history

## Running the Application

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

### 3. Seed the Database (Optional)
```bash
npm run seed
```

This will create:
- Admin user: `admin@example.com` / `admin123`
- Regular user: `user@example.com` / `admin123`
- 8 default skill categories

## Database Management

### Connect to Database
```bash
psql -h localhost -U profile_user -d profile_backend
```

### View Tables
```sql
\dt
```

### View Table Structure
```sql
\d table_name
```

### Backup Database
```bash
pg_dump -h localhost -U profile_user profile_backend > backup.sql
```

### Restore Database
```bash
psql -h localhost -U profile_user -d profile_backend < backup.sql
```

## Troubleshooting

### Connection Issues
1. Check if PostgreSQL is running
2. Verify host, port, and credentials
3. Check firewall settings
4. Ensure database exists

### Permission Issues
```sql
-- Grant all privileges to user
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO profile_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO profile_user;
```

### Reset Database
```bash
# Drop and recreate database
dropdb -h localhost -U profile_user profile_backend
createdb -h localhost -U profile_user profile_backend

# Or use the seed script
npm run seed
```

## Production Considerations

1. **Security**: Use strong passwords and restrict network access
2. **Backup**: Set up automated database backups
3. **Monitoring**: Monitor database performance and connections
4. **Scaling**: Consider connection pooling for high traffic
5. **SSL**: Enable SSL connections for production environments

## Useful Commands

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# View logs
sudo tail -f /var/log/postgresql/postgresql-*.log

# Restart PostgreSQL
sudo systemctl restart postgresql

# Check active connections
psql -h localhost -U profile_user -d profile_backend -c "SELECT * FROM pg_stat_activity;"
```
