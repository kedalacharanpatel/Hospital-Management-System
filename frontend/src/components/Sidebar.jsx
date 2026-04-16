import React from 'react';
import styles from './Sidebar.module.css';

const Sidebar = ({ user, onLogout }) => {
  const menuItems = {
    admin: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Patients', href: '/patients' },
      { label: 'Appointments', href: '/appointments' },
      { label: 'Beds', href: '/beds' },
      { label: 'Doctor Categories', href: '/categories' },
    ],
    receptionist: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Patients', href: '/patients' },
      { label: 'Add Patient', href: '/add-patient' },
      { label: 'Appointments', href: '/appointments' },
      { label: 'Beds', href: '/beds' },
    ],
    doctor: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'My Appointments', href: '/my-appointments' },
      { label: 'Patients', href: '/patients' },
    ],
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h2>🏥 HMS</h2>
      </div>
      <div className={styles.userInfo}>
        <p className={styles.userName}>{user?.name}</p>
        <p className={styles.userRole}>{user?.role}</p>
      </div>
      <nav className={styles.nav}>
        {menuItems[user?.role]?.map((item) => (
          <a key={item.label} href={item.href} className={styles.navItem}>
            {item.label}
          </a>
        ))}
      </nav>
      <button onClick={onLogout} className={styles.logoutBtn}>
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
