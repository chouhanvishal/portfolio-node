#!/bin/bash

echo "🚀 Setting up PostgreSQL for Profile Backend Node.js"
echo "=================================================="

# Check if PostgreSQL is running
if ! pg_isready -h localhost -p 5432 > /dev/null 2>&1; then
    echo "❌ PostgreSQL is not running. Please start PostgreSQL first."
    echo "   Ubuntu/Debian: sudo systemctl start postgresql"
    echo "   macOS: brew services start postgresql"
    exit 1
fi

echo "✅ PostgreSQL is running"

# Create database and user
echo "📊 Creating database and user..."

# Create database
createdb -h localhost -U postgres profile_backend 2>/dev/null || echo "Database 'profile_backend' already exists"

# Create user (you may need to enter postgres password)
psql -h localhost -U postgres -c "CREATE USER profile_user WITH PASSWORD 'profile123';" 2>/dev/null || echo "User 'profile_user' already exists"

# Grant privileges
psql -h localhost -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE profile_backend TO profile_user;" 2>/dev/null
psql -h localhost -U postgres -c "GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO profile_user;" 2>/dev/null
psql -h localhost -U postgres -c "GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO profile_user;" 2>/dev/null

echo "✅ Database setup complete!"

# Create .env file if it doesn't exist
if [ ! -f env ]; then
    echo "📝 Creating env file..."
    cat > env << EOF
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=profile_backend
DB_USER=profile_user
DB_PASSWORD=profile123
DB_DIALECT=postgres
JWT_SECRET=your-super-secret-jwt-key-here-change-this-in-production
JWT_EXPIRE=7d
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
CORS_ORIGIN=http://localhost:3000
EOF
    echo "✅ .env file created"
else
    echo "ℹ️  .env file already exists"
fi

echo ""
echo "🎉 Setup complete! Next steps:"
echo "1. Install dependencies: npm install"
echo "2. Start the server: npm run dev"
echo "3. Seed the database: npm run seed"
echo "4. Test the API: node test-api.js"
echo ""
echo "📊 Database: profile_backend"
echo "👤 User: profile_user"
echo "🔑 Password: profile123"
echo ""
echo "📊 Database Schema:"
echo "   - users_customuser (Django AbstractUser + custom fields)"
echo "   - profiles_socialmedialink"
echo "   - profiles_project"
echo "   - profiles_skillcategory"
echo "   - profiles_skill"
echo "   - profiles_workexperience"
echo ""
echo "⚠️  Remember to change the default password in production!"
