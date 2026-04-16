# Render Deployment Guide

## Option 1: Deploy as Separate Services (Recommended)

### Backend Deployment
1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `hospital-backend`
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Region**: Choose closest to you
   - **Plan**: Free or Pay-As-You-Go

5. Add Environment Variables:
   ```
   NODE_ENV = production
   MONGODB_URI = mongodb+srv://username:password@cluster.mongodb.net/hospital-management
   JWT_SECRET = (generate a strong random string)
   PORT = 5000
   ```

6. Click "Create Web Service"

### Frontend Deployment
1. Click "New +" → "Static Site" (or Web Service)
2. Connect your GitHub repository
3. Configure:
   - **Name**: `hospital-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

4. Add Environment Variables:
   ```
   VITE_API_URL = https://hospital-backend.onrender.com/api
   ```

5. Click "Create Static Site"

## Option 2: Deploy Both with render.yaml

1. Ensure `render.yaml` is in your root directory (we created this)
2. Push to GitHub
3. Go to [render.com](https://render.com)
4. Click "New +" → "Blueprint"
5. Connect your GitHub repository
6. Render will automatically read `render.yaml` and deploy both services

## Option 3: Deploy Frontend Only to Netlify (Simpler)

### Backend on Render
Follow Option 1 Backend steps above

### Frontend on Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Select GitHub and authorize
4. Choose your repository
5. Configure:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Environment variables**: `VITE_API_URL=https://hospital-backend.onrender.com/api`

## Fixing the ENOENT Error

The error occurred because Render was looking for `package.json` in the wrong location. If you see this error:

1. **Check your Render configuration**:
   - Root Directory should be `backend` or `frontend`, not root
   - Build Command should start with `cd backend` or `cd frontend` if using root

2. **Use the provided render.yaml**:
   - Commit and push `render.yaml` to GitHub
   - Use Blueprint deployment method

3. **Or deploy services individually**:
   - Create one service for backend with Root Directory: `backend`
   - Create one service for frontend with Root Directory: `frontend`

## Setting Production Environment Variables

For MongoDB Atlas:
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a cluster (free tier available)
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/hospital-management`
4. Add to Render as `MONGODB_URI`

For JWT Secret:
```bash
# Generate a secure secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Testing Deployment

After deployment:
1. Check backend: `https://hospital-backend.onrender.com/api/`
2. Check frontend: `https://hospital-frontend.onrender.com/`
3. Monitor logs in Render dashboard for errors

## Common Issues

| Error | Solution |
|-------|----------|
| ENOENT package.json | Check Root Directory is set correctly |
| Cannot find module | Run npm install in build command |
| API connection fails | Update VITE_API_URL environment variable |
| Timeout during build | Increase build timeout or optimize dependencies |

## Free Tier Limitations

- Services spin down after 15 minutes of inactivity
- Limited to 0.5GB RAM
- Ideal for testing/demo purposes

## Upgrade to Production

For production use:
1. Upgrade to Paid plan
2. Use custom domain
3. Enable auto-deploy on push
4. Set up error monitoring/logging
