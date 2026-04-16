# Render Deployment Guide

## ⚡ Quick Fix for Memory Issues

If you're getting **"Out of memory"** errors:

### Immediate: Upgrade Plan
- Change from **Free** to **Standard** plan
- Provides 2GB RAM instead of 0.5GB
- Rebuild your service

### Or: Use Memory-Optimized Build
We've updated `render.yaml` with these optimizations:
```yaml
NODE_OPTIONS: --max-old-space-size=512
Build Command: npm ci --only=production && npm cache clean --force
```

The `.npmrc` file also helps reduce memory usage.

---

## Option 1: Deploy as Separate Services (Recommended)

### Backend Deployment
1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `hospital-backend`
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Plan**: **Standard** (recommended for reliability)
   - **Build Command**: `npm ci --only=production && npm cache clean --force`
   - **Start Command**: `npm start`
   - **Region**: Choose closest to you

5. Add Environment Variables:
   ```
   NODE_ENV = production
   NODE_OPTIONS = --max-old-space-size=512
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
   - **Plan**: **Free** (static sites are lightweight)
   - **Build Command**: `npm ci --only=production && npm run build && npm cache clean --force`
   - **Publish Directory**: `dist`

4. Add Environment Variables:
   ```
   NODE_OPTIONS = --max-old-space-size=512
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
| Out of memory (8GB+) | Upgrade to Standard plan or use `npm ci --only=production` |
| Memory errors on free tier | Use NODE_OPTIONS=--max-old-space-size=512 |
| Build keeps failing | Use build-optimized.sh or deploy to separate services |

## Free Tier Limitations

- Services spin down after 15 minutes of inactivity
- Limited to 0.5GB RAM (causes memory errors during build)
- Ideal for testing/demo purposes

## Out of Memory During Build

If you see: `Ran out of memory (used over 8GB) while building your code`

### Solution 1: Upgrade to Standard Plan (Recommended)
- Provides 2GB RAM (much more reliable)
- Only a few dollars per month
- Builds complete successfully

### Solution 2: Optimize on Free Tier
1. **Use `npm ci` instead of `npm install`**
   ```
   npm ci --only=production
   npm cache clean --force
   ```

2. **Limit Node.js heap size**
   Add environment variable:
   ```
   NODE_OPTIONS = --max-old-space-size=512
   ```

3. **Install dependencies separately**
   Don't try to build both services in one step.

4. **Use the optimized render.yaml**
   We've updated it with memory-optimized settings.

### Solution 3: Use `.npmrc`
We created `.npmrc` with optimizations:
- Disables audit (saves memory)
- Disables funding info
- Enables legacy peer deps

### Solution 4: Deploy Frontend Only
- Frontend to **Netlify** (free, unlimited builds)
- Backend to **Render** (upgraded plan)

## Upgrade to Production

For production use:
1. Upgrade Render to Standard or Pro plan (recommended)
2. Use custom domain
3. Enable auto-deploy on push
4. Set up error monitoring/logging
5. Increase memory allocation if needed
