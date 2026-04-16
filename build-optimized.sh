#!/bin/bash
# Optimized build script for memory-constrained environments

set -e

echo "🔧 Starting optimized build..."

# Limit Node.js heap size
export NODE_OPTIONS="--max-old-space-size=512"

# Backend build
echo "📦 Building backend..."
cd backend
npm ci --only=production
npm cache clean --force
cd ..

# Frontend build
echo "⚡ Building frontend..."
cd frontend
npm ci --only=production
npm run build
npm cache clean --force
cd ..

echo "✅ Build complete!"
