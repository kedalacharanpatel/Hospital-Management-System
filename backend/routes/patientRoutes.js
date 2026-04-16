import express from 'express';
import {
  addPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  updatePatientCondition,
  assignDoctor,
  getAdmittedPatients,
} from '../controllers/patientController.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticateToken, authorizeRole('admin', 'receptionist'), addPatient);
router.get('/', authenticateToken, getAllPatients);
router.get('/admitted', authenticateToken, getAdmittedPatients);
router.get('/:id', authenticateToken, getPatientById);
router.put('/:id', authenticateToken, authorizeRole('admin', 'receptionist', 'doctor'), updatePatient);
router.put('/:id/condition', authenticateToken, authorizeRole('doctor'), updatePatientCondition);
router.put('/:id/assign-doctor', authenticateToken, authorizeRole('admin', 'receptionist'), assignDoctor);

export default router;
