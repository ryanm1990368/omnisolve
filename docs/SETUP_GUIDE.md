# NeuroFit - Complete Setup Guide

This guide will walk you through setting up the complete NeuroFit development environment from scratch.

## Prerequisites Installation

### 1. Node.js and npm

**macOS:**
```bash
brew install node@18
```

**Windows:**
Download and install from [nodejs.org](https://nodejs.org/)

**Linux:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Verify installation:
```bash
node --version  # Should be >= 18.0.0
npm --version   # Should be >= 9.0.0
```

### 2. PostgreSQL

**macOS:**
```bash
brew install postgresql@14
brew services start postgresql@14
```

**Windows:**
Download and install from [postgresql.org](https://www.postgresql.org/download/windows/)

**Linux:**
```bash
sudo apt-get install postgresql-14
sudo systemctl start postgresql
```

Create database:
```bash
psql postgres
CREATE DATABASE neurofit;
CREATE USER neurofit_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE neurofit TO neurofit_user;
\q
```

### 3. Redis

**macOS:**
```bash
brew install redis
brew services start redis
```

**Windows:**
Download from [redis.io](https://redis.io/download) or use Docker

**Linux:**
```bash
sudo apt-get install redis-server
sudo systemctl start redis
```

Verify Redis is running:
```bash
redis-cli ping  # Should return PONG
```

### 4. React Native Development Environment

#### For iOS (macOS only):

1. Install Xcode from App Store (14.0 or newer)
2. Install Xcode Command Line Tools:
```bash
xcode-select --install
```
3. Install CocoaPods:
```bash
sudo gem install cocoapods
```

#### For Android:

1. Install Android Studio
2. Install Android SDK (API 33 or higher)
3. Set up environment variables in `~/.zshrc` or `~/.bashrc`:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```
4. Reload shell configuration:
```bash
source ~/.zshrc  # or source ~/.bashrc
```

### 5. Git

**macOS:**
```bash
brew install git
```

**Windows/Linux:**
Download from [git-scm.com](https://git-scm.com/)

## Project Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd omnisolve
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your configuration
nano .env  # or use your preferred editor
```

**Important .env configurations:**
```env
DATABASE_URL=postgresql://neurofit_user:your_password@localhost:5432/neurofit
REDIS_URL=redis://localhost:6379
JWT_SECRET=<generate-a-secure-random-string>
JWT_REFRESH_SECRET=<generate-another-secure-random-string>
```

Generate secure JWT secrets:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Set up database:**
```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database with initial data
npm run seed
```

**Start backend server:**
```bash
npm run dev
```

Backend should be running on `http://localhost:3000`

Verify by visiting: `http://localhost:3000/health`

### 3. Mobile App Setup

Open a new terminal window:

```bash
cd mobile

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file
nano .env
```

**Important .env configurations:**
```env
API_URL=http://localhost:3000/api/v1
WS_URL=ws://localhost:3000
```

**For iOS (macOS only):**
```bash
# Install CocoaPods dependencies
npm run pod-install

# Or manually:
cd ios
pod install
cd ..
```

**Start Metro bundler:**
```bash
npm start
```

**Run on iOS:**
```bash
# In a new terminal
npm run ios

# Or for specific simulator:
npm run ios -- --simulator="iPhone 15 Pro"
```

**Run on Android:**
```bash
# Make sure Android emulator is running or device is connected
npm run android
```

## Troubleshooting

### Backend Issues

**Database connection failed:**
- Verify PostgreSQL is running: `pg_isready`
- Check DATABASE_URL in .env
- Ensure database exists: `psql -l`

**Redis connection failed:**
- Verify Redis is running: `redis-cli ping`
- Check REDIS_URL in .env

**Port already in use:**
```bash
# Find process using port 3000
lsof -i :3000
# Kill process
kill -9 <PID>
```

### Mobile App Issues

**Metro bundler issues:**
```bash
# Clear Metro cache
npm start -- --reset-cache
```

**iOS build fails:**
```bash
# Clean build
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

**Android build fails:**
```bash
# Clean build
cd android
./gradlew clean
cd ..
npm run android
```

**Device not detected:**
- iOS: Make sure Xcode is properly installed
- Android: Enable USB debugging on device, accept RSA key

## Development Workflow

### Running Tests

**Backend:**
```bash
cd backend
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # With coverage
```

**Mobile:**
```bash
cd mobile
npm test              # Run all tests
npm run test:watch    # Watch mode
```

### Linting and Type Checking

**Backend:**
```bash
npm run lint          # Check for linting issues
npm run lint:fix      # Auto-fix linting issues
npm run type-check    # TypeScript type checking
```

**Mobile:**
```bash
npm run lint
npm run lint:fix
npm run type-check
```

### Database Management

**Create migration:**
```bash
cd backend
npm run prisma:migrate -- --name migration_name
```

**View database:**
```bash
npm run prisma:studio
# Opens GUI at http://localhost:5555
```

**Reset database (CAREFUL - deletes all data):**
```bash
npm run prisma:migrate -- reset
```

## Next Steps

1. Read `ARCHITECTURE.md` for technical architecture details
2. Read `docs/UI_UX_FLOW.md` for UI/UX guidelines
3. Check out the example code in `mobile/src/screens/`
4. Review API documentation (once available)
5. Join the team Slack/Discord channel

## Getting Help

- Check existing documentation in `docs/`
- Search closed issues on GitHub
- Ask in team chat channels
- Email: dev-team@neurofit.app

## Useful Commands

```bash
# Backend
npm run dev           # Start development server
npm run build         # Build for production
npm test              # Run tests
npm run prisma:studio # Database GUI

# Mobile
npm start             # Start Metro
npm run ios           # Run on iOS
npm run android       # Run on Android
npm run clean         # Clean build artifacts
```

## Production Build

### Backend
```bash
cd backend
npm run build
npm start
```

### Mobile

**iOS:**
```bash
cd mobile/ios
# Configure signing in Xcode
# Archive and upload to App Store Connect
```

**Android:**
```bash
cd mobile/android
./gradlew assembleRelease
# APK will be in android/app/build/outputs/apk/release/
```

## Environment-Specific Notes

### Development
- Hot reloading enabled
- Detailed error messages
- Debug logging
- Development API endpoints

### Staging
- Production-like environment
- Limited logging
- Real data (non-production)

### Production
- Optimized builds
- Minimal logging
- Production API endpoints
- Analytics enabled
- Error reporting enabled

---

Happy coding! 🚀
