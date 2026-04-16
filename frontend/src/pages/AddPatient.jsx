import React, { useState } from 'react';
import { patientAPI } from '../services/api';
import styles from './AddPatient.module.css';

const AddPatient = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: 'Male',
    bloodGroup: 'O+',
    address: '',
    medicalHistory: '',
    allergies: '',
    admissionDate: '',
    admissionTime: '',
    dischargeDate: '',
    dischargeTime: '',
    expectedDischargeDate: '',
    expectedDischargeTime: '',
    predictedDischargeDate: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await patientAPI.addPatient({
        ...formData,
        medicalHistory: formData.medicalHistory.split(',').map((h) => h.trim()),
        allergies: formData.allergies.split(',').map((a) => a.trim()),
      });

      setMessage('Patient added successfully!');
      setFormData({
        name: '',
        email: '',
        phone: '',
        age: '',
        gender: 'Male',
        bloodGroup: 'O+',
        address: '',
        medicalHistory: '',
        allergies: '',
        admissionDate: '',
        admissionTime: '',
        dischargeDate: '',
        dischargeTime: '',
        expectedDischargeDate: '',
        expectedDischargeTime: '',
        predictedDischargeDate: '',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add patient');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Add New Patient</h1>

      {error && <div className={styles.error}>{error}</div>}
      {message && <div className={styles.success}>{message}</div>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Phone *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange} disabled={loading}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Blood Group</label>
            <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} disabled={loading}>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            disabled={loading}
            rows="3"
          />
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Admission Date <span style={{fontSize: '12px', color: '#666'}}>(Date patient enters hospital)</span></label>
            <input
              type="date"
              name="admissionDate"
              value={formData.admissionDate}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Admission Time</label>
            <input
              type="time"
              name="admissionTime"
              value={formData.admissionTime}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Discharge Date</label>
            <input
              type="date"
              name="dischargeDate"
              value={formData.dischargeDate}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Discharge Time</label>
            <input
              type="time"
              name="dischargeTime"
              value={formData.dischargeTime}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Expected Discharge Date</label>
            <input
              type="date"
              name="expectedDischargeDate"
              value={formData.expectedDischargeDate}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Expected Discharge Time</label>
            <input
              type="time"
              name="expectedDischargeTime"
              value={formData.expectedDischargeTime}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Predicted Discharge Date</label>
            <input
              type="date"
              name="predictedDischargeDate"
              value={formData.predictedDischargeDate}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className={styles.submitBtn}>
          {loading ? 'Adding Patient...' : 'Add Patient'}
        </button>
      </form>
    </div>
  );
};

export default AddPatient;
