#!/bin/bash

# Customer Support Bot - Frontend Installation Script
# This script installs all dependencies for the Next.js frontend

set -e

echo "🚀 Installing Customer Support Bot Frontend Dependencies..."

# Check if we're in the right directory
if [ ! -f "apps/web/package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Navigate to the web app directory
cd apps/web

echo "📦 Installing Node.js dependencies..."

# Install dependencies
npm install

echo "✅ Frontend dependencies installed successfully!"

# Check for environment file
if [ ! -f ".env.local" ]; then
    echo "⚠️  No .env.local file found. Copying from example..."
    cp .env.local.example .env.local
    echo "📝 Please edit .env.local with your configuration"
fi

echo "🎉 Frontend setup completed!"
echo ""
echo "Next steps:"
echo "1. Edit apps/web/.env.local with your API configuration"
echo "2. Run 'npm run dev' from apps/web/ to start the development server"
echo "3. Open http://localhost:3000 in your browser"