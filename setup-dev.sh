#!/bin/bash

# WooNuxt Development Setup Script
# This script helps you get started with WooNuxt development

echo "🚀 WooNuxt Development Setup"
echo "==============================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "📦 Installing pnpm..."
    npm install -g pnpm
fi

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Create development environment file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating development environment file..."
    cp .env.development .env
fi

# Start development server
echo "🚀 Starting development server..."
echo ""
echo "✅ WooNuxt is ready for development!"
echo ""
echo "📋 Next steps:"
echo "   1. The development server will start at http://localhost:3000"
echo "   2. You can use mock data for development without WordPress"
echo "   3. To connect to a real WordPress backend:"
echo "      - Install WordPress with WooCommerce"
echo "      - Install the WP GraphQL plugin"
echo "      - Install the WooNuxt Settings plugin"
echo "      - Update GQL_HOST in your .env file"
echo ""
echo "📖 For more information, see the README.md file"
echo ""

# Start the development server
pnpm dev