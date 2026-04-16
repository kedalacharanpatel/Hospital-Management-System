import express from 'express';
import {
  bookAppointment,
  getAppointmentsByPatient,
  getUpcomingAppointments,
  getTodayAppointments,
  cancelAppointment,
  getAllAppointments,
} from '../controllers/appointmentController.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticateToken, bookAppointment);
router.get('/', authenticateToken, getAllAppointments);
router.get('/today', authenticateToken, getTodayAppointments);
router.get('/upcoming', authenticateToken, getUpcomingAppointments);
router.get('/patient/:patientId', authenticateToken, getAppointmentsByPatient);
router.put('/:id/cancel', authenticateToken, cancelAppointment);

export default router;
