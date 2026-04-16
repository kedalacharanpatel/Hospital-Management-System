deployed in render: https://hospital-management-system-m12g.onrender.com

# Hospital Management Web Application

A comprehensive full-stack Hospital Management System built with React, Node.js, and MongoDB. The application enables efficient management of patients, appointments, beds, and doctors with role-based access control.

## 📋 Features

### Authentication System
- User registration with role selection (Admin, Receptionist, Doctor)
- JWT-based authentication
- Secure password hashing with bcryptjs
- Role-based access control

### Dashboard
- Real-time statistics (total patients, admitted patients, available beds, appointments)
- Responsive dashboard UI
- Quick overview of hospital status

### Patient Management
- Add new patients with detailed medical information
- View all patients list
- Track patient admission status
- Update patient condition and treatment status
- Assign doctors to patients
- Store medical history and allergies

### Appointment System
- Book appointments with doctors by specialty
- Select date and time slots
- View upcoming appointments
- Cancel appointments
- Track appointment status (Scheduled, Completed, Cancelled, No-show)

### Receptionist Panel
- Add and manage patients
- Assign doctors to patients
- Manage appointment schedules
- Track bed availability
- Update patient conditions

### Bed Management
- Display total, occupied, and available beds
- Assign beds to patients
- Release beds on discharge
- Filter beds by ward (ICU, General, Cardiac, Orthopedic, Neurology)
- Track bed status

### Doctor Management
- Create doctor specializations/categories
- Assign doctors to categories
- View available doctors by specialty

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Fast build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS Modules** - Component styling

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
hackathon/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── patientController.js
│   │   ├── appointmentController.js
│   │   ├── bedController.js
│   │   └── doctorCategoryController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Patient.js
│   │   ├── Appointment.js
│   │   ├── Bed.js
│   │   └── DoctorCategory.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── patientRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── bedRoutes.js
│   │   └── doctorCategoryRoutes.js
│   ├── .env
│   ├── package.json
│   ├── seed.js
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Sidebar.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Patients.jsx
    │   │   ├── AddPatient.jsx
    │   │   ├── Appointments.jsx
    │   │   ├── Beds.jsx
    │   │   └── DoctorCategories.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── App.css
    │   └── index.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation & Setup

#### 1. Clone the Repository
```bash
cd hackathon
```

#### 2. Backend Setup

Navigate to backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital-management
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

**Note:** If using MongoDB Atlas (cloud), your MONGODB_URI will look like:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital-management
```

#### 3. Seed Sample Data (Optional but Recommended)

Before running the server, populate the database with sample data:
```bash
npx node seed.js
```

This creates:
- 1 Admin user
- 2 Receptionist users
- 4 Doctor users (one for each specialty)
- 13 Hospital beds
- 5 Sample patients
- 2 Sample appointments

Login credentials for testing:
- **Admin**: admin@hospital.com / password123
- **Receptionist**: receptionist@hospital.com / password123
- **Doctor**: dr.emily@hospital.com / password123

#### 4. Start Backend Server

Development mode with auto-reload:
```bash
npm run dev
```

Or production mode:
```bash
npm start
```

Server runs on `http://localhost:5000`

#### 5. Frontend Setup

In a new terminal, navigate to frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start development server:
```bash
npm run dev
```

Application opens on `http://localhost:5173`

## 📱 User Roles & Permissions

### Admin
- Full access to all features
- Create doctor categories
- Manage all users
- View all appointments and patients
- Bed management

### Receptionist
- Add and manage patients
- Assign doctors to patients
- Manage appointments
- Check bed availability
- View bed assignments

### Doctor
- View assigned patients
- Update patient condition and treatment status
- View own appointments
- Add medical notes

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Patients
- `GET /api/patients` - Get all patients
- `POST /api/patients` - Add new patient
- `GET /api/patients/:id` - Get patient by ID
- `PUT /api/patients/:id` - Update patient
- `PUT /api/patients/:id/condition` - Update patient condition
- `PUT /api/patients/:id/assign-doctor` - Assign doctor
- `GET /api/patients/admitted` - Get admitted patients

### Appointments
- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Book appointment
- `GET /api/appointments/upcoming` - Get upcoming appointments
- `GET /api/appointments/today` - Get today's appointments
- `GET /api/appointments/patient/:patientId` - Get patient appointments
- `PUT /api/appointments/:id/cancel` - Cancel appointment

### Beds
- `GET /api/beds` - Get all beds
- `GET /api/beds/stats` - Get bed statistics
- `GET /api/beds/available` - Get available beds
- `GET /api/beds/:id` - Get bed by ID
- `POST /api/beds` - Create new bed
- `PUT /api/beds/:id/assign` - Assign bed to patient
- `PUT /api/beds/:id/release` - Release bed

### Doctor Categories
- `GET /api/doctor-categories` - Get all categories
- `POST /api/doctor-categories` - Create category
- `GET /api/doctor-categories/:id` - Get category by ID
- `GET /api/doctor-categories/:id/doctors` - Get doctors by category
- `POST /api/doctor-categories/:id/assign-doctor` - Assign doctor to category

## 🎨 UI Features

- Modern gradient design with purple and blue colors
- Responsive layout that works on desktop and tablet
- Sidebar navigation with role-based menu
- Real-time statistics cards
- Modal dialogs for viewing detailed information
- Form validation and error handling
- Loading indicators
- Success and error toast messages

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcryptjs
- Role-based access control (RBAC)
- CORS protection
- Protected routes and endpoints
- Input validation on backend

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check connection string in `.env` file
- Verify database exists

### Port Already in Use
- Backend: Change PORT in `.env` file
- Frontend: Vite uses port 5173 by default, modify in `vite.config.js` if needed

### CORS Issues
- Ensure CORS_ORIGIN in backend `.env` matches frontend URL
- Default: `http://localhost:5173`

### Sample Data Not Loading
- Delete existing data: `db.users.deleteMany({})`
- Run seed script again: `npm run seed`

## 📝 Sample Data Overview

The seeded database includes:

| Entity | Count | Details |
|--------|-------|---------|
| Users | 8 | 1 Admin, 2 Receptionists, 4 Doctors |
| Patients | 5 | Various conditions and admission states |
| Beds | 13 | Across 5 wards: ICU, General, Cardiac, Orthopedic, Neurology |
| Doctor Categories | 4 | Cardiologist, Neurologist, General Physician, Orthopedic |
| Appointments | 2 | Sample future appointments |

## 🚀 Production Deployment

### Backend (Heroku, Railway, etc.)
1. Set environment variables on hosting platform
2. Build: `npm install`
3. Start: `npm start`

### Frontend (Vercel, Netlify, etc.)
1. Build: `npm run build`
2. Deploy dist folder
3. Set API URL environment variable

## 📚 Additional Features You Can Add

- Email notifications for appointments
- SMS alerts for doctors
- Patient medical records download (PDF)
- Prescription management
- Lab reports storage
- Video consultation integration
- Analytics dashboard with charts
- Inventory management for medicines
- Staff schedule management
- Insurance verification

## 🤝 Contributing

Feel free to fork and create pull requests for any improvements.

## 📄 License

This project is open source and available under the MIT License.

## 💡 Support

For issues or questions, create an issue in the repository or contact support.

---

**Built with ❤️ for healthcare management**
