# Project Structure - Next.js App Router Architecture

## Complete Folder Structure

```
customer-support-bot/
├── README.md                           # Main project documentation
├── docker-compose.yml                  # Development environment setup
├── .gitignore                          # Git ignore rules
├── .env.example                        # Environment variables template
├── package.json                        # Root workspace configuration
├── turbo.json                          # Turbo monorepo configuration (optional)
│
├── apps/                               # Applications (monorepo structure)
│   ├── web/                           # Next.js Frontend Application
│   │   ├── app/                       # App Router directory (Next.js 13+)
│   │   │   ├── globals.css            # Global styles
│   │   │   ├── layout.tsx             # Root layout component
│   │   │   ├── page.tsx               # Home page (chat interface)
│   │   │   ├── loading.tsx            # Global loading UI
│   │   │   ├── error.tsx              # Global error UI
│   │   │   ├── not-found.tsx          # 404 page
│   │   │   │
│   │   │   ├── (auth)/                # Route group for authentication
│   │   │   │   ├── login/
│   │   │   │   │   ├── page.tsx       # Login page
│   │   │   │   │   └── loading.tsx    # Login loading state
│   │   │   │   └── layout.tsx         # Auth layout (no header/sidebar)
│   │   │   │
│   │   │   ├── (dashboard)/           # Route group for authenticated pages
│   │   │   │   ├── dashboard/
│   │   │   │   │   ├── page.tsx       # User dashboard
│   │   │   │   │   ├── loading.tsx    # Dashboard loading
│   │   │   │   │   └── bookings/
│   │   │   │   │       ├── page.tsx   # Bookings management
│   │   │   │   │       └── [id]/
│   │   │   │   │           └── page.tsx # Individual booking details
│   │   │   │   ├── profile/
│   │   │   │   │   └── page.tsx       # User profile management
│   │   │   │   └── layout.tsx         # Dashboard layout (with navigation)
│   │   │   │
│   │   │   └── api/                   # API Routes (App Router style)
│   │   │       ├── auth/
│   │   │       │   ├── login/
│   │   │       │   │   └── route.ts   # POST /api/auth/login
│   │   │       │   ├── logout/
│   │   │       │   │   └── route.ts   # POST /api/auth/logout
│   │   │       │   └── refresh/
│   │   │       │       └── route.ts   # POST /api/auth/refresh
│   │   │       ├── chat/
│   │   │       │   ├── route.ts       # POST /api/chat (proxy to backend)
│   │   │       │   └── stream/
│   │   │       │       └── route.ts   # GET /api/chat/stream (SSE)
│   │   │       ├── bookings/
│   │   │       │   ├── route.ts       # GET, POST /api/bookings
│   │   │       │   └── [id]/
│   │   │       │       └── route.ts   # GET, PUT, DELETE /api/bookings/[id]
│   │   │       └── health/
│   │   │           └── route.ts       # GET /api/health
│   │   │
│   │   ├── components/                # Reusable React components
│   │   │   ├── ui/                    # Base UI components (shadcn/ui)
│   │   │   │   ├── button.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── toast.tsx
│   │   │   │   └── index.ts           # Barrel export
│   │   │   ├── layout/                # Layout components
│   │   │   │   ├── header.tsx         # App header with user menu
│   │   │   │   ├── sidebar.tsx        # Navigation sidebar
│   │   │   │   ├── footer.tsx         # App footer
│   │   │   │   └── navigation.tsx     # Main navigation component
│   │   │   ├── chat/                  # Chat interface components
│   │   │   │   ├── chat-interface.tsx # Main chat container
│   │   │   │   ├── message-list.tsx   # Message history display
│   │   │   │   ├── message-bubble.tsx # Individual message component
│   │   │   │   ├── chat-input.tsx     # Message input form
│   │   │   │   ├── typing-indicator.tsx # Loading states
│   │   │   │   ├── confirmation-dialog.tsx # Tool confirmation
│   │   │   │   └── chat-context.tsx   # Chat state provider
│   │   │   ├── booking/               # Booking-related components
│   │   │   │   ├── flight-card.tsx    # Flight information display
│   │   │   │   ├── hotel-card.tsx     # Hotel booking display
│   │   │   │   ├── car-rental-card.tsx # Car rental display
│   │   │   │   ├── excursion-card.tsx # Trip recommendation display
│   │   │   │   ├── booking-summary.tsx # Booking confirmation
│   │   │   │   └── booking-history.tsx # Past bookings list
│   │   │   ├── forms/                 # Form components
│   │   │   │   ├── login-form.tsx     # Authentication form
│   │   │   │   ├── search-form.tsx    # Search filters
│   │   │   │   └── profile-form.tsx   # User profile editing
│   │   │   └── providers/             # Context providers
│   │   │       ├── auth-provider.tsx  # Authentication context
│   │   │       ├── theme-provider.tsx # Theme/dark mode context
│   │   │       └── query-provider.tsx # React Query provider
│   │   │
│   │   ├── lib/                       # Utility libraries
│   │   │   ├── api.ts                 # API client configuration
│   │   │   ├── auth.ts                # Authentication utilities
│   │   │   ├── utils.ts               # General utility functions
│   │   │   ├── constants.ts           # App constants
│   │   │   ├── validations.ts         # Form validation schemas
│   │   │   └── types.ts               # TypeScript type definitions
│   │   │
│   │   ├── hooks/                     # Custom React hooks
│   │   │   ├── use-auth.ts            # Authentication state management
│   │   │   ├── use-chat.ts            # Chat functionality
│   │   │   ├── use-bookings.ts        # Booking data management
│   │   │   ├── use-local-storage.ts   # Local storage utilities
│   │   │   └── use-websocket.ts       # WebSocket connection
│   │   │
│   │   ├── services/                  # API service layers
│   │   │   ├── auth.service.ts        # Authentication API calls
│   │   │   ├── chat.service.ts        # Chat API integration
│   │   │   ├── booking.service.ts     # Booking operations
│   │   │   └── api.config.ts          # API configuration
│   │   │
│   │   ├── styles/                    # Styling files
│   │   │   ├── globals.css            # Global CSS (Tailwind imports)
│   │   │   └── components.css         # Component-specific styles
│   │   │
│   │   ├── public/                    # Static assets
│   │   │   ├── images/
│   │   │   │   ├── logo.svg
│   │   │   │   └── avatars/
│   │   │   ├── icons/
│   │   │   └── favicon.ico
│   │   │
│   │   ├── __tests__/                 # Frontend tests
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   └── utils/
│   │   │
│   │   ├── package.json               # Frontend dependencies
│   │   ├── next.config.js             # Next.js configuration
│   │   ├── tailwind.config.js         # Tailwind CSS configuration
│   │   ├── tsconfig.json              # TypeScript configuration
│   │   ├── components.json            # shadcn/ui configuration
│   │   └── .env.local.example         # Frontend environment variables
│   │
│   └── api/                           # Python Backend Application
│       ├── app/
│       │   ├── __init__.py
│       │   ├── main.py                # FastAPI application entry point
│       │   ├── config.py              # Configuration management
│       │   ├── database.py            # Database connection and setup
│       │   └── dependencies.py        # FastAPI dependency injection
│       │
│       ├── api/                       # API layer
│       │   ├── __init__.py
│       │   ├── v1/                    # API versioning
│       │   │   ├── __init__.py
│       │   │   ├── routes/            # API route definitions
│       │   │   │   ├── __init__.py
│       │   │   │   ├── auth.py        # Authentication endpoints
│       │   │   │   ├── chat.py        # Chat interface endpoints
│       │   │   │   ├── users.py       # User management
│       │   │   │   ├── flights.py     # Flight management
│       │   │   │   ├── hotels.py      # Hotel booking
│       │   │   │   ├── cars.py        # Car rental
│       │   │   │   ├── excursions.py  # Trip recommendations
│       │   │   │   └── health.py      # Health check endpoints
│       │   │   └── middleware/        # API middleware
│       │   │       ├── __init__.py
│       │   │       ├── auth.py        # JWT authentication
│       │   │       ├── cors.py        # CORS configuration
│       │   │       ├── logging.py     # Request logging
│       │   │       └── rate_limit.py  # Rate limiting
│       │   └── exceptions/            # Custom exceptions
│       │       ├── __init__.py
│       │       ├── auth.py            # Authentication exceptions
│       │       └── business.py        # Business logic exceptions
│       │
│       ├── core/                      # Core business logic
│       │   ├── __init__.py
│       │   ├── models/                # Database models (SQLAlchemy)
│       │   │   ├── __init__.py
│       │   │   ├── base.py            # Base model class
│       │   │   ├── user.py            # User model
│       │   │   ├── flight.py          # Flight-related models
│       │   │   ├── hotel.py           # Hotel models
│       │   │   ├── car_rental.py      # Car rental models
│       │   │   ├── excursion.py       # Excursion models
│       │   │   └── chat.py            # Chat session models
│       │   ├── schemas/               # Pydantic schemas
│       │   │   ├── __init__.py
│       │   │   ├── base.py            # Base schema classes
│       │   │   ├── auth.py            # Authentication schemas
│       │   │   ├── chat.py            # Chat message schemas
│       │   │   ├── user.py            # User schemas
│       │   │   ├── booking.py         # Booking schemas
│       │   │   └── response.py        # API response schemas
│       │   ├── security/              # Security utilities
│       │   │   ├── __init__.py
│       │   │   ├── auth.py            # Authentication logic
│       │   │   ├── jwt.py             # JWT token handling
│       │   │   └── permissions.py     # Role-based permissions
│       │   └── services/              # Business logic services
│       │       ├── __init__.py
│       │       ├── auth.service.py    # Authentication service
│       │       ├── user.service.py    # User management service
│       │       ├── chat.service.py    # Chat orchestration
│       │       └── booking.service.py # Booking operations
│       │
│       ├── langgraph/                 # LangGraph AI workflows
│       │   ├── __init__.py
│       │   ├── graph.py               # Main graph definition
│       │   ├── state.py               # Graph state management
│       │   ├── nodes/                 # Graph nodes
│       │   │   ├── __init__.py
│       │   │   ├── primary.py         # Primary assistant node
│       │   │   ├── flight.py          # Flight assistant node
│       │   │   ├── hotel.py           # Hotel assistant node
│       │   │   ├── car_rental.py      # Car rental assistant node
│       │   │   └── excursion.py       # Excursion assistant node
│       │   ├── tools/                 # LangChain tools
│       │   │   ├── __init__.py
│       │   │   ├── base.py            # Base tool classes
│       │   │   ├── flights.py         # Flight booking tools
│       │   │   ├── hotels.py          # Hotel booking tools
│       │   │   ├── cars.py            # Car rental tools
│       │   │   ├── excursions.py      # Excursion tools
│       │   │   ├── policy.py          # Policy lookup tools
│       │   │   └── search.py          # External search tools
│       │   ├── assistants/            # Assistant implementations
│       │   │   ├── __init__.py
│       │   │   ├── base.py            # Base assistant class
│       │   │   ├── primary.py         # Primary routing assistant
│       │   │   ├── flight.py          # Flight booking specialist
│       │   │   ├── hotel.py           # Hotel booking specialist
│       │   │   ├── car_rental.py      # Car rental specialist
│       │   │   └── excursion.py       # Excursion specialist
│       │   ├── prompts/               # LLM prompts
│       │   │   ├── __init__.py
│       │   │   ├── system.py          # System prompts
│       │   │   ├── primary.py         # Primary assistant prompts
│       │   │   └── specialists.py     # Specialist assistant prompts
│       │   └── utils/                 # Graph utilities
│       │       ├── __init__.py
│       │       ├── formatting.py     # Response formatting
│       │       ├── validation.py     # Input validation
│       │       └── error_handling.py # Error handling utilities
│       │
│       ├── infrastructure/            # Infrastructure layer
│       │   ├── __init__.py
│       │   ├── database/              # Database operations
│       │   │   ├── __init__.py
│       │   │   ├── connection.py      # Database connections
│       │   │   ├── repositories/      # Repository pattern
│       │   │   │   ├── __init__.py
│       │   │   │   ├── base.py        # Base repository
│       │   │   │   ├── user.py        # User repository
│       │   │   │   ├── flight.py      # Flight repository
│       │   │   │   ├── hotel.py       # Hotel repository
│       │   │   │   ├── car_rental.py  # Car rental repository
│       │   │   │   └── excursion.py   # Excursion repository
│       │   │   └── migrations/        # Alembic migrations
│       │   │       ├── env.py
│       │   │       ├── script.py.mako
│       │   │       └── versions/
│       │   ├── external/              # External service integrations
│       │   │   ├── __init__.py
│       │   │   ├── anthropic.py       # Anthropic API client
│       │   │   ├── openai.py          # OpenAI API client
│       │   │   ├── tavily.py          # Tavily search API
│       │   │   └── email.py           # Email service
│       │   └── cache/                 # Caching layer
│       │       ├── __init__.py
│       │       ├── redis.py           # Redis cache implementation
│       │       └── memory.py          # In-memory cache
│       │
│       ├── utils/                     # Utility functions
│       │   ├── __init__.py
│       │   ├── logger.py              # Logging configuration
│       │   ├── validators.py          # Data validation
│       │   ├── formatters.py          # Data formatting
│       │   └── exceptions.py          # Exception utilities
│       │
│       ├── tests/                     # Backend tests
│       │   ├── __init__.py
│       │   ├── conftest.py            # Pytest configuration
│       │   ├── unit/                  # Unit tests
│       │   │   ├── test_services/
│       │   │   ├── test_models/
│       │   │   └── test_utils/
│       │   ├── integration/           # Integration tests
│       │   │   ├── test_api/
│       │   │   ├── test_database/
│       │   │   └── test_langgraph/
│       │   └── e2e/                   # End-to-end tests
│       │       └── test_workflows/
│       │
│       ├── requirements.txt           # Production dependencies
│       ├── requirements-dev.txt       # Development dependencies
│       ├── pyproject.toml             # Python project configuration
│       ├── alembic.ini                # Database migration config
│       ├── .env.example               # Environment variables template
│       └── Dockerfile                 # Container configuration
│
├── packages/                          # Shared packages (monorepo)
│   ├── types/                         # Shared TypeScript types
│   │   ├── package.json
│   │   ├── src/
│   │   │   ├── index.ts               # Main export
│   │   │   ├── api.ts                 # API interface types
│   │   │   ├── chat.ts                # Chat message types
│   │   │   ├── booking.ts             # Booking-related types
│   │   │   ├── user.ts                # User-related types
│   │   │   └── common.ts              # Common types
│   │   └── tsconfig.json
│   └── ui-config/                     # Shared UI configuration
│       ├── package.json
│       ├── tailwind.config.js         # Shared Tailwind config
│       └── globals.css                # Shared global styles
│
├── database/                          # Database files and scripts
│   ├── init/
│   │   ├── schema.sql                 # Initial database schema
│   │   ├── seed_data.sql              # Development seed data
│   │   ├── policies.md                # Company policies data
│   │   └── sample_bookings.sql        # Sample booking data
│   ├── migrations/                    # Manual migration scripts
│   │   ├── 001_initial_tables.sql
│   │   ├── 002_add_chat_sessions.sql
│   │   └── 003_add_booking_history.sql
│   └── travel.sqlite                  # SQLite database file (gitignored)
│
├── docs/                              # Documentation
│   ├── architecture/
│   │   ├── OVERVIEW.md                # This file - system architecture
│   │   ├── API_DESIGN.md              # API design decisions
│   │   ├── LANGGRAPH_DESIGN.md        # LangGraph workflow design
│   │   └── DATABASE_DESIGN.md         # Database schema design
│   ├── setup/
│   │   ├── DEVELOPMENT.md             # Development environment setup
│   │   ├── DEPLOYMENT.md              # Production deployment guide
│   │   ├── ENVIRONMENT.md             # Environment variables guide
│   │   └── TESTING.md                 # Testing strategy and setup
│   ├── api/
│   │   ├── README.md                  # API documentation overview
│   │   └── openapi.json               # OpenAPI/Swagger specification
│   └── user/
│       ├── USER_GUIDE.md              # End-user guide
│       └── ADMIN_GUIDE.md             # Administrator guide
│
└── scripts/                           # Development and deployment scripts
    ├── setup/
    │   ├── install.sh                 # Install all dependencies
    │   ├── setup-db.sh                # Initialize database
    │   └── setup-env.sh               # Setup environment files
    ├── dev/
    │   ├── start.sh                   # Start development servers
    │   ├── reset-db.sh                # Reset database to initial state
    │   ├── test.sh                    # Run all tests
    │   └── lint.sh                    # Run linting and formatting
    └── deploy/
        ├── build.sh                   # Build production assets
        ├── docker-build.sh            # Build Docker containers
        └── deploy.sh                  # Deploy to production
```

## Key App Router Features

### 1. File-Based Routing
- `app/page.tsx` - Page components
- `app/layout.tsx` - Layout components
- `app/loading.tsx` - Loading UI
- `app/error.tsx` - Error handling
- `app/not-found.tsx` - 404 pages

### 2. Route Groups
- `(auth)` - Authentication pages with minimal layout
- `(dashboard)` - Protected pages with full navigation

### 3. API Routes
- `app/api/*/route.ts` - API endpoints
- Support for GET, POST, PUT, DELETE methods
- TypeScript-first approach

### 4. Advanced Features
- Server Components by default
- Client Components when needed (`'use client'`)
- Streaming and Suspense support
- Middleware for authentication
- Parallel and intercepting routes

### 5. Performance Optimizations
- Automatic code splitting
- Image optimization
- Font optimization
- Bundle analysis integration

This structure leverages all the modern Next.js App Router capabilities while maintaining clean separation of concerns and scalability.