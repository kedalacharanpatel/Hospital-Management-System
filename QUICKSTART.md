# Quick Start Guide - Hospital Management System

## Prerequisites
- Node.js v14+ installed
- MongoDB running locally or MongoDB Atlas account
- npm or yarn

## 🚀 Quick Setup (5 minutes)

### Step 1: Start MongoDB
```powershell
# If using local MongoDB
mongod

# OR use MongoDB Compass/Atlas cloud version
```

### Step 2: Setup Backend
```powershell
cd backend
npm install
npm run seed
npm run dev
```
✅ Backend running on `http://localhost:5000`

### Step 3: Setup Frontend (New Terminal)
```powershell
cd frontend
npm install
npm run dev
```
✅ Frontend running on `http://localhost:5173`

## 🔐 Test Login Credentials

Use any of these accounts to test:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hospital.com | password123 |
| Receptionist | receptionist@hospital.com | password123 |
| Doctor | dr.emily@hospital.com | password123 |

## 📋 What's Included

✅ 5 sample patients (some admitted, some outpatient)
✅ 4 doctor specialists (Cardiology, Neurology, General, Orthopedic)
✅ 13 hospital beds across different wards
✅ 2 appointment examples
✅ Full role-based access control

## 🎯 Try These Actions

1. **Login** with any credential above
2. **Dashboard** - See real-time stats
4. **View Patients** - Check patient list (admission/discharge date & time now displayed; expected discharge time included)
5. **Add Patient** (Receptionist only) - Add a new patient with optional admission/discharge times
5. **Manage Beds** - See bed availability
6. **View Appointments** - See upcoming appointments

## 🛠️ Useful Commands

```powershell
# Backend
cd backend
npm run dev      # Start with hot reload
npm start        # Start production
npm run seed     # Reseed sample data

# Frontend
cd frontend
npm run dev      # Development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## ⚠️ Common Issues

**MongoDB connection failed?**
- Make sure MongoDB is running
- Check connection string in `backend/.env`

**Port 5000 already in use?**
- Stop the process using port 5000
- Or change PORT in `.env` file

**Port 5173 already in use?**
- Edit `frontend/vite.config.js` and change port

## 📚 API Documentation

All API calls require JWT token in Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Main API Routes:
- `/api/auth/` - Authentication
- `/api/patients/` - Patient management
- `/api/appointments/` - Appointments
- `/api/beds/` - Bed management
- `/api/doctor-categories/` - Doctor specializations

## 🎨 UI Overview

- **Sidebar** - Navigation menu (role-based)
- **Dashboard** - Key metrics and statistics
- **Patients** - View and manage patients
- **Appointments** - Schedule and manage appointments
- **Beds** - Track hospital bed status
- **Doctor Categories** - View doctor specializations

## ✨ Next Steps

1. Explore each module with test data
2. Create new patients
3. Book appointments
4. Manage bed assignments
5. Update patient conditions
6. Try different user roles

## 📞 Support

For detailed documentation, see `README.md`

---

Happy coding! 🏥
