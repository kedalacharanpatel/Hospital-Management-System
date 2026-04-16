# GitHub Setup Guide

This guide helps you push the Hospital Management System project to GitHub.

## Prerequisites

- Git installed on your computer
- GitHub account
- GitHub CLI (optional but recommended) or Git credentials configured

## Step 1: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com) and log in
2. Click the "+" icon in the top-right corner and select "New repository"
3. Name your repository: `hospital-management` (or your preferred name)
4. Add description: "A comprehensive Hospital Management System"
5. Choose visibility: Public or Private
6. **Do NOT initialize with README** (we already have one)
7. Click "Create repository"

## Step 2: Initialize Git Locally (First Time Only)

If Git hasn't been initialized in the project directory:

```bash
cd c:\Users\USER\OneDrive\Desktop\hackathon
git init
git add .
git commit -m "Initial commit: Hospital Management System"
```

## Step 3: Add Remote and Push

Replace `YOUR_USERNAME` with your GitHub username and `hospital-management` with your repository name:

```bash
git remote add origin https://github.com/YOUR_USERNAME/hospital-management.git
git branch -M main
git push -u origin main
```

Or using SSH (if configured):
```bash
git remote add origin git@github.com:YOUR_USERNAME/hospital-management.git
git branch -M main
git push -u origin main
```

## Step 4: Verify Push

Check your GitHub repository at `https://github.com/YOUR_USERNAME/hospital-management` to confirm all files are uploaded.

## Important Files Already Configured

✅ `.gitignore` - Excludes node_modules, .env files, and build artifacts  
✅ `.env.example` - Template for environment variables (in both backend and frontend)  
✅ `LICENSE` - MIT License  
✅ `CONTRIBUTING.md` - Contribution guidelines  
✅ `.gitattributes` - Line ending standardization  
✅ `.github/workflows/ci.yml` - CI/CD pipeline for automated testing  

## What NOT to Commit

The `.gitignore` files ensure these are excluded:
- `node_modules/` - Install with `npm install`
- `.env` - Create locally from `.env.example`
- `dist/` & `build/` - Generated build files
- `.log` files - Debug logs
- IDE files (`.vscode/`, `.idea/`)

## Future Updates

After the initial push, use standard Git workflow:

```bash
# Make changes to your code
git add .
git commit -m "Your meaningful commit message"
git push origin main
```

## Branches

Recommended workflow:
- `main` - Production-ready code
- `develop` - Development branch
- `feature/feature-name` - Feature branches

```bash
# Create and switch to feature branch
git checkout -b feature/your-feature-name

# Push feature branch
git push -u origin feature/your-feature-name

# Create Pull Request on GitHub when ready
```

## Need Help?

- Check Git documentation: https://git-scm.com/doc
- GitHub documentation: https://docs.github.com
- Common issues and solutions in CONTRIBUTING.md
