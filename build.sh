#!/bin/bash
# Build script for Render deployment

echo "Installing dependencies..."
npm install

echo "Building backend and frontend..."
npm run build

echo "Build complete!"
