import React, { useState, useEffect } from 'react';
import { bedAPI } from '../services/api';
import styles from './Beds.module.css';

const Beds = () => {
  const [beds, setBeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchBeds();
  }, []);

  const fetchBeds = async () => {
    try {
      setLoading(true);
      const [bedsResponse, statsResponse] = await Promise.all([
        bedAPI.getAllBeds(),
        bedAPI.getBedStats(),
      ]);
      setBeds(bedsResponse.data);
      setStats(statsResponse.data);
    } catch (err) {
      setError('Failed to load beds');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className={styles.container}><p>Loading beds...</p></div>;

  return (
    <div className={styles.container}>
      <h1>Bed Management</h1>
      {error && <div className={styles.error}>{error}</div>}

      {stats && (
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span>Total Beds:</span>
            <strong>{stats.total}</strong>
          </div>
          <div className={styles.statItem}>
            <span>Occupied:</span>
            <strong>{stats.occupied}</strong>
          </div>
          <div className={styles.statItem}>
            <span>Available:</span>
            <strong>{stats.available}</strong>
          </div>
        </div>
      )}

      <div className={styles.bedsGrid}>
        {beds.map((bed) => (
          <div
            key={bed._id}
            className={`${styles.bedCard} ${
              bed.bedCondition === 'Occupied' ? styles.occupied : styles.available
            }`}
          >
            <div className={styles.bedNumber}>{bed.bedNumber}</div>
            <div className={styles.bedWard}>{bed.ward}</div>
            <div className={styles.bedStatus}>
              {bed.bedCondition === 'Occupied' ? '🔴 Occupied' : '🟢 Available'}
            </div>
            {bed.assignedPatient && (
              <div className={styles.patientInfo}>
                <p>{bed.assignedPatient.name}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Beds;
