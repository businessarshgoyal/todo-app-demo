#!/bin/bash

# Todo App Deployment Script
set -e

echo "🚀 Starting deployment process..."

# Check if we're on the main branch
BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$BRANCH" != "main" ]; then
  echo "❌ Deployment only allowed from main branch. Current branch: $BRANCH"
  exit 1
fi

# Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
  echo "❌ You have uncommitted changes. Please commit or stash them first."
  exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Run tests
echo "🧪 Running tests..."
npm run test:ci

# Run linting
echo "🔍 Running linter..."
npm run lint

# Check formatting
echo "✨ Checking code formatting..."
npm run format -- --check

# Build the application
echo "🏗️  Building application..."
npm run build

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
if command -v vercel &> /dev/null; then
  vercel --prod
else
  echo "❌ Vercel CLI not found. Please install it with: npm install -g vercel"
  exit 1
fi

echo "✅ Deployment completed successfully!"
echo "🎉 Your app is now live!"
