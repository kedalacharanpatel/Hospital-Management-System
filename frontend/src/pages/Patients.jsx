import React, { useState, useEffect } from 'react';
import { patientAPI } from '../services/api';
import styles from './Patients.module.css';

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const response = await patientAPI.getAllPatients();
      setPatients(response.data);
    } catch (err) {
      setError('Failed to load patients');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (patient) => {
    setError('');
    setMessage('');
    setSelectedPatient(patient);
    setEditData({
      name: patient.name || '',
      email: patient.email || '',
      phone: patient.phone || '',
      age: patient.age || '',
      gender: patient.gender || '',
      bloodGroup: patient.bloodGroup || '',
      address: patient.address || '',
      medicalHistory: (patient.medicalHistory || []).join(', '),
      allergies: (patient.allergies || []).join(', '),
      admissionDate: patient.admissionDate ? new Date(patient.admissionDate).toISOString().split('T')[0] : '',
      admissionTime: patient.admissionTime || '',
      dischargeDate: patient.dischargeDate ? new Date(patient.dischargeDate).toISOString().split('T')[0] : '',
      dischargeTime: patient.dischargeTime || '',
      expectedDischargeDate: patient.expectedDischargeDate ? new Date(patient.expectedDischargeDate).toISOString().split('T')[0] : '',
      expectedDischargeTime: patient.expectedDischargeTime || '',
      predictedDischargeDate: patient.predictedDischargeDate ? new Date(patient.predictedDischargeDate).toISOString().split('T')[0] : '',
    });
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const payload = {
        name: editData.name,
        email: editData.email,
        phone: editData.phone,
        age: editData.age,
        gender: editData.gender,
        bloodGroup: editData.bloodGroup,
        address: editData.address,
        medicalHistory: editData.medicalHistory.split(',').map((h) => h.trim()),
        allergies: editData.allergies.split(',').map((a) => a.trim()),
        admissionDate: editData.admissionDate || '',
        admissionTime: editData.admissionTime || '',
        dischargeDate: editData.dischargeDate || '',
        dischargeTime: editData.dischargeTime || '',
        expectedDischargeDate: editData.expectedDischargeDate || '',
        expectedDischargeTime: editData.expectedDischargeTime || '',
        predictedDischargeDate: editData.predictedDischargeDate || '',
      };
      await patientAPI.updatePatient(selectedPatient._id, payload);
      setMessage('Patient updated successfully');
      setError('');
      setIsEditing(false);
      setSelectedPatient(null);
      fetchPatients();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update patient';
      setError(msg);
    }
  };

  if (loading) return <div className={styles.container}><p>Loading patients...</p></div>;

  // form component for editing
  const EditPatientForm = ({ data, onChange, onSave, onCancel }) => (
    <div className={styles.editForm}>
      <h3>Edit Patient</h3>
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>Name</label>
          <input type="text" name="name" value={data.name} onChange={onChange} />
        </div>
        <div className={styles.formGroup}>
          <label>Phone</label>
          <input type="text" name="phone" value={data.phone} onChange={onChange} />
        </div>
      </div>
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>Email</label>
          <input type="email" name="email" value={data.email} onChange={onChange} />
        </div>
        <div className={styles.formGroup}>
          <label>Age</label>
          <input type="number" name="age" value={data.age} onChange={onChange} />
        </div>
      </div>
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>Gender</label>
          <select name="gender" value={data.gender} onChange={onChange}>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <label>Blood Group</label>
          <select name="bloodGroup" value={data.bloodGroup} onChange={onChange}>
            <option>O+</option>
            <option>O-</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
          </select>
        </div>
      </div>
      <div className={styles.formGroup}>
        <label>Address</label>
        <textarea name="address" value={data.address} onChange={onChange} rows="2" />
      </div>
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>Medical History</label>
          <input name="medicalHistory" value={data.medicalHistory} onChange={onChange} />
        </div>
        <div className={styles.formGroup}>
          <label>Allergies</label>
          <input name="allergies" value={data.allergies} onChange={onChange} />
        </div>
      </div>
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>Expected Discharge Date</label>
          <input type="date" name="expectedDischargeDate" value={data.expectedDischargeDate} onChange={onChange} />
        </div>
        <div className={styles.formGroup}>
          <label>Predicted Discharge</label>
          <input type="date" name="predictedDischargeDate" value={data.predictedDischargeDate} onChange={onChange} />
        </div>
      </div>
      <div className={styles.formRow}>
        <button onClick={onSave} className={styles.submitBtn}>Save</button>
        <button onClick={onCancel} className={styles.cancelBtn}>Cancel</button>
      </div>
    </div>
  );

  return (
    <div className={styles.container}>
      <h1>Patients List</h1>
      {message && <div className={styles.success}>{message}</div>}
      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.table}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Age</th>
              <th>Blood Group</th>
              <th>Admission</th>
              <th>Discharge</th>
              <th>Expected Discharge</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient._id}>
                <td>{patient.name}</td>
                <td>{patient.email}</td>
                <td>{patient.phone}</td>
                <td>{patient.age}</td>
                <td>{patient.bloodGroup}</td>
                <td>{patient.admissionDate ? new Date(patient.admissionDate).toLocaleDateString() + ' ' + (patient.admissionTime||'') : '-'}</td>
                <td>{patient.dischargeDate ? new Date(patient.dischargeDate).toLocaleDateString() + ' ' + (patient.dischargeTime||'') : '-'}</td>
                <td>{patient.expectedDischargeDate ? new Date(patient.expectedDischargeDate).toLocaleDateString() : '-'} {patient.expectedDischargeTime || ''}</td>
                <td>
                  <span className={patient.isAdmitted ? styles.admitted : styles.outpatient}>
                    {patient.isAdmitted ? 'Admitted' : 'Outpatient'}
                  </span>
                </td>
                <td>
                  <button onClick={() => setSelectedPatient(patient)} className={styles.viewBtn}>
                    View
                  </button>
                  <button onClick={() => handleEdit(patient)} className={styles.editBtn} style={{marginLeft:'5px'}}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPatient && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <span className={styles.close} onClick={() => {setSelectedPatient(null); setIsEditing(false);}}>
              &times;
            </span>
            {!isEditing ? (
              <>
                <h2>{selectedPatient.name}</h2>
                <div className={styles.details}>
                  <p><strong>Email:</strong> {selectedPatient.email}</p>
                  <p><strong>Phone:</strong> {selectedPatient.phone}</p>
                  <p><strong>Age:</strong> {selectedPatient.age}</p>
                  <p><strong>Gender:</strong> {selectedPatient.gender}</p>
                  <p><strong>Blood Group:</strong> {selectedPatient.bloodGroup}</p>
                  <p><strong>Address:</strong> {selectedPatient.address}</p>
                  <p><strong>Status:</strong> {selectedPatient.isAdmitted ? 'Admitted' : 'Outpatient'}</p>
                  {selectedPatient.admissionDate && (
                    <p><strong>Admission:</strong> {new Date(selectedPatient.admissionDate).toLocaleDateString()} {selectedPatient.admissionTime}</p>
                  )}
                  {selectedPatient.dischargeDate && (
                    <p><strong>Discharge:</strong> {new Date(selectedPatient.dischargeDate).toLocaleDateString()} {selectedPatient.dischargeTime}</p>
                  )}
                  {(selectedPatient.expectedDischargeDate || selectedPatient.expectedDischargeTime) && (
                    <p><strong>Expected Discharge:</strong> {selectedPatient.expectedDischargeDate ? new Date(selectedPatient.expectedDischargeDate).toLocaleDateString() : ''} {selectedPatient.expectedDischargeTime || ''}</p>
                  )}
                  <p><strong>Condition Severity:</strong> {selectedPatient.condition?.severity}</p>
                  <p><strong>Treatment Status:</strong> {selectedPatient.condition?.treatmentStatus}</p>
                </div>
              </>
            ) : (
              <>
                {error && <div className={styles.error}>{error}</div>}
                <EditPatientForm data={editData} onChange={handleEditChange} onSave={handleSave} onCancel={() => setIsEditing(false)} />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Patients;
