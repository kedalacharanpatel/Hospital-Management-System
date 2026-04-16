# Hospital Management System - Deployment Guide

## Netlify Deployment

### Quick Deploy Button
Click the button below to deploy directly to Netlify:

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/kedalashivacharan/Hospital-management-system)

### Manual Deployment Steps

1. **Prerequisites**
   - GitHub account
   - Netlify account (free at netlify.com)

2. **Connect Repository**
   - Log in to Netlify
   - Click "Add new site" → "Import an existing project"
   - Select GitHub and authorize
   - Choose your `hospital-management-system` repository

3. **Configure Build Settings**
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Environment variables:
     ```
     VITE_API_URL=https://your-backend-api.com/api
     VITE_NODE_ENV=production
     ```

4. **Deploy**
   - Click "Deploy site"
   - Your frontend will be live in ~5 minutes

## Vercel Deployment (Alternative)

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Select `frontend` folder as root
5. Add environment variables
6. Deploy

## Docker Deployment

### Build Docker Image
```bash
# Build frontend image
docker build -t hospital-frontend ./frontend

# Run frontend container
docker run -p 80:5173 hospital-frontend

# Build backend image
docker build -t hospital-backend ./backend

# Run backend container
docker run -p 5000:5000 -e MONGODB_URI=mongodb://... hospital-backend
```

## Environment Variables

### Frontend (.env.production)
```env
VITE_API_URL=https://your-backend-api.com/api
VITE_NODE_ENV=production
```

### Backend (.env.production)
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/hospital-management
JWT_SECRET=your-secret-key
```

## SSL Certificate
- Netlify provides free SSL automatically
- GitHub Pages: Free SSL included
- Custom domain: Add DNS records as per hosting provider

## Continuous Deployment
Commits to `main` branch automatically trigger new builds and deployments.

## Monitoring
- Netlify Analytics
- Error tracking
- Performance monitoring

## Support
For issues during deployment, check:
- Build logs in your hosting dashboard
- Environment variables configuration
- CORS settings if API isn't responding
