import React, { useState, useEffect } from 'react';
import { bedAPI, patientAPI, appointmentAPI } from '../services/api';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    admittedPatients: 0,
    availableBeds: 0,
    totalBeds: 0,
    todayAppointments: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const [bedStats, patients, admittedPatients, todayAppointments] = await Promise.all([
        bedAPI.getBedStats(),
        patientAPI.getAllPatients(),
        patientAPI.getAdmittedPatients(),
        appointmentAPI.getTodayAppointments(),
      ]);

      setStats({
        totalPatients: patients.data.length,
        admittedPatients: admittedPatients.data.length,
        availableBeds: bedStats.data.available,
        totalBeds: bedStats.data.total,
        todayAppointments: todayAppointments.data.length,
      });
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className={styles.container}><p>Loading...</p></div>;

  return (
    <div className={styles.container}>
      <h1>Dashboard</h1>
      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>👥</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Total Patients</p>
            <p className={styles.statValue}>{stats.totalPatients}</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>🏥</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Admitted Patients</p>
            <p className={styles.statValue}>{stats.admittedPatients}</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>🛏️</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Available Beds</p>
            <p className={styles.statValue}>{stats.availableBeds}/{stats.totalBeds}</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>📅</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Today's Appointments</p>
            <p className={styles.statValue}>{stats.todayAppointments}</p>
          </div>
        </div>
      </div>

      <div className={styles.welcomeSection}>
        <h2>Welcome to Hospital Management System</h2>
        <p>Manage patients, appointments, beds, and doctors efficiently.</p>
      </div>
    </div>
  );
};

export default Dashboard;
