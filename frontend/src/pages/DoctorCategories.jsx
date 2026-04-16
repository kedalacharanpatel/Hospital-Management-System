import React, { useState, useEffect } from 'react';
import { doctorCategoryAPI } from '../services/api';
import styles from './DoctorCategories.module.css';

const DoctorCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await doctorCategoryAPI.getAllCategories();
      setCategories(response.data);
    } catch (err) {
      setError('Failed to load categories');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;

    try {
      await doctorCategoryAPI.createCategory({ name: newCategory });
      setNewCategory('');
      setShowForm(false);
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add category');
    }
  };

  if (loading) return <div className={styles.container}><p>Loading categories...</p></div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Doctor Categories</h1>
        <button onClick={() => setShowForm(!showForm)} className={styles.addBtn}>
          {showForm ? 'Cancel' : '➕ Add Category'}
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {showForm && (
        <form onSubmit={handleAddCategory} className={styles.form}>
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Category name (e.g., Cardiologist)"
            required
          />
          <button type="submit">Add Category</button>
        </form>
      )}

      <div className={styles.categoriesGrid}>
        {categories.map((category) => (
          <div key={category._id} className={styles.categoryCard}>
            <h3>{category.name}</h3>
            <p className={styles.doctorCount}>
              <strong>{category.doctors?.length || 0}</strong> doctors
            </p>
            {category.doctors && category.doctors.length > 0 && (
              <div className={styles.doctorsList}>
                {category.doctors.map((doctor) => (
                  <div key={doctor._id} className={styles.doctorItem}>
                    <span>{doctor.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorCategories;
