# Customer Support Bot - Swiss Airlines

A sophisticated AI-powered customer support bot built with Next.js, FastAPI, and LangGraph. The bot helps customers with flight bookings, hotel reservations, car rentals, and trip recommendations through natural language conversations.

## 🚀 Overview

This project implements a multi-agent customer support system inspired by the [LangChain customer support tutorial](https://langchain-ai.github.io/langgraph/tutorials/customer-support/customer-support/), enhanced for production use with modern full-stack architecture.

### Key Features

- **Multi-Agent AI System**: Specialized assistants for different booking domains
- **Natural Language Interface**: Conversational booking and management
- **Real-time Chat**: Seamless user experience with instant responses
- **Secure Operations**: User confirmation for sensitive transactions
- **Comprehensive Booking**: Flights, hotels, car rentals, and activities
- **Policy Integration**: Automated company policy lookup and enforcement

## 🏗️ Architecture

### Technology Stack

- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Backend**: FastAPI with Python, LangGraph, SQLAlchemy
- **Database**: SQLite (development) with PostgreSQL migration path
- **AI/LLM**: Anthropic Claude, OpenAI embeddings, Tavily search
- **Authentication**: JWT tokens with secure session management

### System Components

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Next.js       │    │   FastAPI       │    │   SQLite        │
│   Frontend      │────│   Backend       │────│   Database      │
│                 │    │   + LangGraph   │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### AI Workflow Architecture

```
                    ┌─────────────────────────────────┐
                    │        Primary Assistant         │
                    │    (Intent Detection & Routing)  │
                    └─────────────┬───────────────────┘
                                  │
                ┌─────────────────┼─────────────────┐
                │                 │                 │
      ┌─────────▼─────────┐  ┌───▼───┐  ┌─────────▼─────────┐
      │  Flight Assistant │  │ Hotel │  │ Car Rental        │
      │                   │  │ Asst. │  │ Assistant         │
      └───────────────────┘  └───────┘  └───────────────────┘
                │                              │
      ┌─────────▼─────────┐        ┌─────────▼─────────┐
      │ Excursion         │        │ Policy Lookup     │
      │ Assistant         │        │ Assistant         │
      └───────────────────┘        └───────────────────┘
```

## 📁 Project Structure

```
customer-support-bot/
├── apps/
│   ├── web/                    # Next.js Frontend
│   │   ├── app/                # App Router structure
│   │   ├── components/         # React components
│   │   ├── lib/                # Utilities and configuration
│   │   └── hooks/              # Custom React hooks
│   └── api/                    # Python Backend
│       ├── app/                # FastAPI application
│       ├── core/               # Business logic and models
│       ├── langgraph/          # AI workflow implementation
│       └── infrastructure/     # Database and external services
├── database/                   # Database schema and migrations
├── docs/                       # Comprehensive documentation
├── packages/                   # Shared packages (types, UI config)
└── scripts/                    # Development and deployment scripts
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **npm**
- **Python** 3.11+ and **pip**
- **SQLite** (included with Python)
- **API Keys**: Anthropic, OpenAI, Tavily

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd customer-support-bot
   ```

2. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys and configuration
   ```

3. **Install dependencies**
   ```bash
   # Install all dependencies (frontend + backend)
   ./scripts/setup/install.sh
   ```

4. **Initialize database**
   ```bash
   ./scripts/setup/setup-db.sh
   ```

5. **Start development servers**
   ```bash
   ./scripts/dev/start.sh
   ```

6. **Open the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## 🔧 Development

### Environment Variables

```bash
# Backend (.env)
ANTHROPIC_API_KEY=your_anthropic_key
OPENAI_API_KEY=your_openai_key
TAVILY_API_KEY=your_tavily_key
DATABASE_URL=sqlite:///./database/travel.sqlite
SECRET_KEY=your_secret_key_for_jwt
CORS_ORIGINS=http://localhost:3000

# Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_APP_NAME=Swiss Airlines Support
```

### Development Commands

```bash
# Start development servers
./scripts/dev/start.sh

# Run tests
./scripts/dev/test.sh

# Reset database
./scripts/dev/reset-db.sh

# Lint and format code
./scripts/dev/lint.sh
```

### Database Management

```bash
# Create new migration
cd apps/api && alembic revision --autogenerate -m "description"

# Apply migrations
cd apps/api && alembic upgrade head

# Seed development data
./scripts/dev/seed-data.sh
```

## 🤖 AI Capabilities

### Supported Operations

- **Flight Management**
  - Search available flights
  - Update existing bookings
  - Cancel reservations
  - Policy compliance checking

- **Hotel Booking**
  - Search accommodations by location and dates
  - Book hotel reservations
  - Modify existing bookings

- **Car Rental**
  - Search rental options
  - Book vehicles
  - Manage rental periods

- **Trip Recommendations**
  - Discover local activities
  - Book excursions and tours
  - Get personalized suggestions

### Safety Features

- **User Confirmation**: All booking changes require explicit approval
- **Policy Enforcement**: Automatic validation against company policies
- **Error Recovery**: Graceful handling of failures with retry logic
- **Audit Logging**: Complete tracking of all operations

## 📚 Documentation

Comprehensive documentation is available in the `/docs` directory:

- **[Architecture Overview](docs/architecture/OVERVIEW.md)**: System design and principles
- **[Folder Structure](docs/architecture/FOLDER_STRUCTURE.md)**: Project organization details
- **[LangGraph Design](docs/architecture/LANGGRAPH_DESIGN.md)**: AI workflow implementation
- **[Database Design](docs/architecture/DATABASE_DESIGN.md)**: Schema and data modeling
- **[API Design](docs/architecture/API_DESIGN.md)**: REST API specification

## 🧪 Testing

```bash
# Run all tests
npm run test

# Backend tests only
cd apps/api && pytest

# Frontend tests only
cd apps/web && npm run test

# End-to-end tests
npm run test:e2e
```

## 🚀 Deployment

### Production Build

```bash
# Build all applications
./scripts/deploy/build.sh

# Build Docker containers
./scripts/deploy/docker-build.sh
```

### Docker Deployment

```bash
# Development environment
docker-compose up -d

# Production environment
docker-compose -f docker-compose.prod.yml up -d
```

### Environment-Specific Configuration

- **Development**: SQLite database, verbose logging
- **Staging**: PostgreSQL, performance monitoring
- **Production**: Optimized settings, security hardening

## 🔒 Security

### Authentication & Authorization
- JWT-based stateless authentication
- Role-based access control
- Passenger ID validation for booking operations

### Data Protection
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- HTTPS enforcement

### AI Safety
- User confirmation for sensitive operations
- Prompt injection protection
- Output sanitization
- Comprehensive audit logging

## 📊 Monitoring & Analytics

### Performance Metrics
- Response time tracking
- Tool execution success rates
- User satisfaction scores
- Token usage and costs

### Logging & Debugging
- Structured logging with correlation IDs
- Error tracking and alerting
- Performance monitoring
- LLM conversation analysis

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

### Code Standards
- TypeScript for frontend code
- Python type hints for backend
- Comprehensive test coverage
- Documentation for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [LangChain](https://langchain.com/) for the foundational tutorial
- [LangGraph](https://langchain-ai.github.io/langgraph/) for the workflow framework
- [Anthropic](https://anthropic.com/) for Claude LLM capabilities
- [Vercel](https://vercel.com/) for Next.js framework

## 📞 Support

For questions and support:
- **Documentation**: Check the `/docs` directory
- **Issues**: Open a GitHub issue
- **Discussions**: Use GitHub Discussions for questions

---

**Built with ❤️ for Swiss Airlines Customer Support**