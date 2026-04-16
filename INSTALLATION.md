# Installation & Setup Guide

## System Requirements

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (comes with Node.js)
- **MongoDB**: Latest stable version
- **Git**: For cloning repository (optional)
- **Minimum RAM**: 2GB
- **Disk Space**: 500MB

## Step-by-Step Installation

### ✅ Step 1: Install Prerequisites

#### Step 1.1: Install Node.js

**Windows:**
1. Download from https://nodejs.org/
2. Download the LTS version
3. Run the installer
4. Follow the installation wizard
5. Verify installation:
   ```powershell
   node --version
   npm --version
   ```

**macOS:**
```bash
brew install node
```

**Linux:**
```bash
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Step 1.2: Install MongoDB

**Windows:**
1. Download from https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Install MongoDB as a Service"
4. Use default installation directory
5. Start MongoDB service:
   ```powershell
   net start MongoDB
   ```

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

**Verify MongoDB Installation:**
```powershell
# Test connection
mongo
# Should open MongoDB shell
exit
```

If you prefer cloud MongoDB:
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string
- Use in `backend/.env` as MONGODB_URI

### ✅ Step 2: Download Project Files

**Option A: Using Git**
```powershell
git clone <repository-url>
cd hackathon
```

**Option B: Download ZIP**
1. Download project as ZIP
2. Extract to desired location
3. Navigate to project folder

### ✅ Step 3: Install Backend Dependencies

```powershell
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Wait for installation to complete
```

**Troubleshooting:**
- If npm install fails, try: `npm install --legacy-peer-deps`
- Clear cache: `npm cache clean --force`
- Delete node_modules and try again: `rmdir /s node_modules`

### ✅ Step 4: Configure Backend Environment

Create `.env` file in `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital-management
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

**Or for MongoDB Atlas cloud:**

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital-management?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### ✅ Step 5: Populate Sample Data

```powershell
# Make sure you're in backend directory
cd backend

# Seed database with sample data
npm run seed

# You should see: ✅ Database seeded successfully!
```

This creates:
- Admin user: admin@hospital.com
- Receptionist: receptionist@hospital.com
- 4 Doctors with different specialties
- 5 Sample patients
- 13 Hospital beds
- Sample appointments

### ✅ Step 6: Start Backend Server

```powershell
# In backend directory
npm run dev

# Should see:
# ✓ MongoDB connected successfully
# ✓ Server running on port 5000
```

Keep this terminal running!

### ✅ Step 7: Install Frontend Dependencies

**Open a NEW terminal/PowerShell window:**

```powershell
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Wait for installation to complete
```

### ✅ Step 8: Start Frontend Development Server

```powershell
# In frontend directory
npm run dev

# Should see:
# VITE v4.x.x  ready in xxx ms
# ➜  Local:   http://localhost:5173/
```

### ✅ Step 9: Access the Application

1. Open browser
2. Visit: `http://localhost:5173`
3. Login with credentials:
   - Email: `admin@hospital.com`
   - Password: `password123`

## 🎯 Verification Checklist

- [ ] MongoDB is running (check Task Manager or Terminal)
- [ ] Backend installed with no errors
- [ ] Backend `.env` configured
- [ ] Sample data seeded
- [ ] Backend running on port 5000
- [ ] Frontend installed with no errors
- [ ] Frontend running on port 5173
- [ ] Can login to application
- [ ] Dashboard displays statistics

## 📁 Project Structure After Setup

```
hackathon/
├── backend/
│   ├── node_modules/          (after npm install)
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── .env                    (after configuration)
│   ├── .gitignore
│   ├── package.json
│   ├── seed.js
│   └── server.js
│
├── frontend/
│   ├── node_modules/           (after npm install)
│   ├── src/
│   ├── .env
│   ├── .gitignore
│   ├── vite.config.js
│   ├── package.json
│   └── index.html
│
├── README.md
├── QUICKSTART.md
├── DATABASE_SCHEMA.md
├── API_ENDPOINTS.md
└── INSTALLATION.md
```

## 🔧 Common Issues & Solutions

### Issue: "MongoDB connection error"
**Solution:**
1. Check if MongoDB service is running
2. Verify MONGODB_URI in `.env`
3. Test: Open new PowerShell, type `mongo`
4. If fails, restart MongoDB service

### Issue: "Port 5000 already in use"
**Solution:**
1. Change PORT in `backend/.env` to 5001
2. Or kill process:
   ```powershell
   netstat -ano | findstr :5000
   taskkill /PID <PID_NUMBER> /F
   ```

### Issue: "Port 5173 already in use"
**Solution:**
1. Edit `frontend/vite.config.js`:
   ```javascript
   server: {
     port: 5174,  // Change to different port
   }
   ```

### Issue: "Cannot find module errors"
**Solution:**
```powershell
# Clear cache
npm cache clean --force

# Reinstall
rm -r node_modules
npm install
```

### Issue: "npm install fails"
**Solution:**
```powershell
# Try with legacy peer deps
npm install --legacy-peer-deps

# Or upgrade npm
npm install -g npm@latest
npm install
```

### Issue: "CORS errors in console"
**Solution:**
Check `backend/.env` CORS_ORIGIN matches your frontend URL:
```env
CORS_ORIGIN=http://localhost:5173
```

### Issue: "401 Unauthorized errors"
**Solution:**
1. Clear browser localStorage
2. Logout and login again
3. Check JWT_SECRET in `.env`

## 🚀 Next Steps

1. **Explore Features:**
   - Login with different roles (Admin, Receptionist, Doctor)
   - Try each menu option
   - Test patient management
   - Manage appointments and beds

2. **Learn the Code:**
   - Review backend controllers
   - Check frontend components
   - Understand the authentication flow
   - Study API structure

3. **Test API:**
   - Use Postman or cURL
   - Reference `API_ENDPOINTS.md`
   - Test all endpoints
   - Check response formats

4. **Customize:**
   - Add more fields to models
   - Create additional pages
   - Modify UI colors/styling
   - Add email notifications

5. **Deploy:**
   - Learn about Heroku/Railway (Backend)
   - Learn about Vercel/Netlify (Frontend)
   - Set up environment variables
   - Deploy to production

## 📞 Support & Help

- Check `README.md` for full documentation
- Review `API_ENDPOINTS.md` for API details
- Check `DATABASE_SCHEMA.md` for data structure
- Look at sample data in `backend/seed.js`

## 🎓 Learning Resources

- **React**: https://react.dev
- **Node.js/Express**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **Vite**: https://vitejs.dev

---

Congratulations! 🎉 Your Hospital Management System is ready to use!

For questions or issues, refer to the documentation files or create an issue in the repository.
