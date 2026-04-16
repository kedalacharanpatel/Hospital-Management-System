import React, { useState, useEffect } from 'react';
import { appointmentAPI, doctorCategoryAPI } from '../services/api';
import styles from './Appointments.module.css';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await appointmentAPI.getUpcomingAppointments();
      setAppointments(response.data);
    } catch (err) {
      setError('Failed to load appointments');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await appointmentAPI.cancelAppointment(appointmentId);
        setAppointments(appointments.filter((a) => a._id !== appointmentId));
      } catch (err) {
        setError('Failed to cancel appointment');
      }
    }
  };

  if (loading) return <div className={styles.container}><p>Loading appointments...</p></div>;

  return (
    <div className={styles.container}>
      <h1>Upcoming Appointments</h1>
      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.appointmentsList}>
        {appointments.length === 0 ? (
          <p className={styles.empty}>No upcoming appointments</p>
        ) : (
          appointments.map((appointment) => (
            <div key={appointment._id} className={styles.appointmentCard}>
              <div className={styles.appointmentHeader}>
                <h3>{appointment.patient?.name}</h3>
                <span className={styles.status}>{appointment.status}</span>
              </div>
              <div className={styles.appointmentDetails}>
                <p>
                  <strong>Doctor:</strong> {appointment.doctor?.name}
                </p>
                <p>
                  <strong>Specialty:</strong> {appointment.doctorCategory?.name}
                </p>
                <p>
                  <strong>Date:</strong> {new Date(appointment.appointmentDate).toLocaleDateString()}
                </p>
                <p>
                  <strong>Time:</strong> {appointment.timeSlot}
                </p>
                {appointment.reason && (
                  <p>
                    <strong>Reason:</strong> {appointment.reason}
                  </p>
                )}
              </div>
              <div className={styles.appointmentActions}>
                <button
                  onClick={() => handleCancel(appointment._id)}
                  className={styles.cancelBtn}
                  disabled={appointment.status === 'Cancelled'}
                >
                  Cancel Appointment
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Appointments;
