import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import AddPatient from './pages/AddPatient';
import Appointments from './pages/Appointments';
import Beds from './pages/Beds';
import DoctorCategories from './pages/DoctorCategories';
import './App.css';

const App = () => {
  const { user, token, loading, logout } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="loading">
        <p>Loading...</p>
      </div>
    );
  }

  if (!token) {
    return <Login />;
  }

  return (
    <div className="appContainer">
      <Sidebar user={user} onLogout={logout} />
      <div className="mainContent">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/add-patient" element={<AddPatient />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/beds" element={<Beds />} />
          <Route path="/categories" element={<DoctorCategories />} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
