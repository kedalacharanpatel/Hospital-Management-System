#!/bin/bash
# Start script for Render deployment

# Determine which service to start based on environment variable
if [ "$SERVICE" = "backend" ]; then
  cd backend && npm start
elif [ "$SERVICE" = "frontend" ]; then
  cd frontend && npm run preview
else
  echo "Error: SERVICE environment variable not set. Use 'backend' or 'frontend'"
  exit 1
fi
