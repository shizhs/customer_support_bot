# Development Environment Setup

This guide will help you set up the development environment for the Customer Support Bot project.

## Prerequisites

### Required Software

#### Node.js and npm
- **Version**: Node.js 18.17.0 or higher
- **Installation**: Download from [nodejs.org](https://nodejs.org/) or use a version manager

```bash
# Using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 22
nvm use 22

# Verify installation
node --version  # Should be 22.14.0+
npm --version   # Should be 10.9.2+
```

#### Python
- **Version**: Python 3.11 or higher
- **Installation**: Download from [python.org](https://python.org/) or use a version manager

```bash
# Using python venv (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Verify installation
python --version  # Should be 3.12.8+
pip --version     # Should be 24.3.1+
```

#### Git
- **Version**: Git 2.30 or higher
- **Installation**: Download from [git-scm.com](https://git-scm.com/)

```bash
# Verify installation
git --version  # Should be 2.30+
```

### API Keys Required

You'll need API keys from the following services:

1. **Anthropic** (for Claude LLM)
   - Sign up at [console.anthropic.com](https://console.anthropic.com/)
   - Create an API key
   - Plan: Recommended to start with Pay-as-you-go

2. **OpenAI** (for embeddings and backup LLM)
   - Sign up at [platform.openai.com](https://platform.openai.com/)
   - Create an API key
   - Plan: Recommended to start with Pay-as-you-go

3. **Tavily** (for web search functionality)
   - Sign up at [tavily.com](https://tavily.com/)
   - Get a free API key
   - Plan: Free tier sufficient for development

## Project Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd customer-support-bot
```

### 2. Environment Configuration

#### Backend Environment (.env)

```bash
# Copy the example environment file
cp apps/api/.env.example apps/api/.env

# Edit the file with your configuration
nano apps/api/.env
```

**Backend Environment Variables:**

```bash
# LLM API Keys
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
OPENAI_API_KEY=sk-your-openai-key-here
TAVILY_API_KEY=tvly-your-tavily-key-here

# Database Configuration
DATABASE_URL=sqlite:///./../../database/travel.sqlite
DATABASE_ECHO=true  # Set to false in production

# Security
SECRET_KEY=your-super-secret-jwt-key-min-32-chars
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7

# API Configuration
API_V1_STR=/api/v1
PROJECT_NAME=Customer Support Bot
DEBUG=true

# CORS Settings
CORS_ORIGINS=["http://localhost:3000", "http://127.0.0.1:3000"]

# External Services
LANGSMITH_API_KEY=your-langsmith-key  # Optional for monitoring
LANGSMITH_PROJECT=customer-support-bot
```

#### Frontend Environment (.env.local)

```bash
# Copy the example environment file
cp apps/web/.env.local.example apps/web/.env.local

# Edit the file with your configuration
nano apps/web/.env.local
```

**Frontend Environment Variables:**

```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws

# App Configuration
NEXT_PUBLIC_APP_NAME=Travel Agent Support
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_COMPANY_NAME=Sydney Travel Agent

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=false
NEXT_PUBLIC_ENABLE_CHAT_HISTORY=true
NEXT_PUBLIC_ENABLE_VOICE_INPUT=false

# Development Settings
NEXT_PUBLIC_DEBUG=true
NEXT_PUBLIC_MOCK_API=false
```

### 3. Install Dependencies

#### Option A: Automated Installation (Recommended)

```bash
# Run the installation script
chmod +x scripts/setup/install.sh
./scripts/setup/install.sh
```

#### Option B: Manual Installation

**Backend Dependencies:**

```bash
cd apps/api

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
pip install -r requirements-dev.txt
```

**Frontend Dependencies:**

```bash
cd apps/web

# Install Node.js dependencies
npm install

# Install shared packages
cd ../../packages/types && npm install
cd ../ui-config && npm install
```

### 4. Database Setup

#### Initialize Database

```bash
# Run the database setup script
chmod +x scripts/setup/setup-db.sh
./scripts/setup/setup-db.sh
```

#### Manual Database Setup

```bash
cd apps/api

# Activate virtual environment
source venv/bin/activate

# Run database migrations
alembic upgrade head

# Seed development data
python scripts/seed_development_data.py
```

### 5. Verify Installation

#### Start Development Servers

```bash
# Option A: Use the start script
chmod +x scripts/dev/start.sh
./scripts/dev/start.sh

# Option B: Start manually
# Terminal 1 - Backend
cd apps/api && source venv/bin/activate && uvicorn app.main:app --reload --port 8000

# Terminal 2 - Frontend
cd apps/web && npm run dev
```

#### Test the Setup

1. **Frontend**: Open http://localhost:3000
   - Should show the chat interface
   - Should be able to register/login

2. **Backend API**: Open http://localhost:8000/docs
   - Should show the FastAPI documentation
   - All endpoints should be listed

3. **Database**: Check database exists
   ```bash
   ls -la database/travel.sqlite
   ```

4. **Test Chat Functionality**:
   - Login with test account
   - Send a message like "What flights do I have?"
   - Should get a response from the AI assistant

## Development Workflow

### Daily Development

```bash
# Start development environment
./scripts/dev/start.sh

# In separate terminals, you can:
# - Make code changes (auto-reload enabled)
# - Run tests
# - Check logs
```

### Running Tests

```bash
# Run all tests
./scripts/dev/test.sh

# Run specific test suites
cd apps/api && pytest tests/unit/
cd apps/web && npm run test
```

### Database Operations

```bash
# Reset database to clean state
./scripts/dev/reset-db.sh

# Create new migration
cd apps/api && alembic revision --autogenerate -m "description"

# Apply migrations
cd apps/api && alembic upgrade head

# Downgrade migration
cd apps/api && alembic downgrade -1
```

### Code Quality

```bash
# Run linting and formatting
./scripts/dev/lint.sh

# Manual commands
cd apps/api && black . && isort . && flake8
cd apps/web && npm run lint && npm run format
```

## Development Tools

### Recommended IDE Setup

#### VS Code Extensions

```json
{
  "recommendations": [
    "ms-python.python",
    "ms-python.black-formatter",
    "ms-python.isort",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-typescript-next",
    "ms-vscode.vscode-json",
    "ms-vscode.vscode-yaml"
  ]
}
```

#### VS Code Settings

```json
{
  "python.defaultInterpreterPath": "./apps/api/venv/bin/python",
  "python.formatting.provider": "black",
  "python.sorting.provider": "isort",
  "editor.formatOnSave": true,
  "typescript.preferences.includePackageJsonAutoImports": "on",
  "tailwindCSS.includeLanguages": {
    "typescript": "javascript",
    "typescriptreact": "javascript"
  }
}
```

### Browser Extensions

- **React Developer Tools**: For debugging React components
- **Apollo Client Devtools**: If using GraphQL
- **Redux DevTools**: For state management debugging

### Debugging

#### Backend Debugging

```bash
# Start with debugger
cd apps/api && python -m debugpy --listen 5678 --wait-for-client -m uvicorn app.main:app --reload
```

#### Frontend Debugging

```bash
# Start with debug mode
cd apps/web && npm run dev:debug
```

### Database Management

#### SQLite Browser
Install a SQLite browser for database inspection:
- **DB Browser for SQLite**: https://sqlitebrowser.org/
- **SQLite Studio**: https://sqlitestudio.pl/

#### Database Queries

```bash
# Open database in SQLite CLI
sqlite3 database/travel.sqlite

# Common queries
.tables                          # List all tables
.schema users                    # Show table schema
SELECT * FROM users LIMIT 5;    # Query data
```

## Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find process using port
lsof -i :3000  # or :8000

# Kill process
kill -9 <PID>
```

#### Python Virtual Environment Issues
```bash
# Recreate virtual environment
rm -rf apps/api/venv
cd apps/api && python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

#### Node.js Module Issues
```bash
# Clear npm cache and reinstall
cd apps/web
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

#### Database Issues
```bash
# Reset database completely
rm database/travel.sqlite
./scripts/setup/setup-db.sh
```

#### API Key Issues
- Verify API keys are correctly set in `.env` files
- Check API key permissions and quotas
- Test API keys with simple curl commands

### Getting Help

1. **Check the logs**: Look at terminal output for error messages
2. **Review documentation**: Check `/docs` directory for detailed guides
3. **Test individual components**: Isolate the issue to frontend, backend, or database
4. **Check environment variables**: Ensure all required variables are set
5. **Verify API keys**: Test external service connectivity

### Performance Tips

1. **Use SSD storage** for better database performance
2. **Allocate sufficient RAM** (minimum 8GB recommended)
3. **Close unnecessary applications** during development
4. **Use terminal multiplexer** (tmux/screen) for managing multiple processes

This setup guide should get you up and running with the Customer Support Bot development environment. For additional help, refer to the specific component documentation in the `/docs` directory.