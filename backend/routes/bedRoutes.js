import express from 'express';
import {
  createBed,
  getAllBeds,
  getBedById,
  assignBedToPatient,
  releaseBed,
  getAvailableBeds,
  getBedsByWard,
  getBedStats,
} from '../controllers/bedController.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticateToken, authorizeRole('admin'), createBed);
router.get('/', authenticateToken, getAllBeds);
router.get('/stats', authenticateToken, getBedStats);
router.get('/available', authenticateToken, getAvailableBeds);
router.get('/ward/:ward', authenticateToken, getBedsByWard);
router.get('/:id', authenticateToken, getBedById);
router.put('/:id/assign', authenticateToken, authorizeRole('admin', 'receptionist'), assignBedToPatient);
router.put('/:id/release', authenticateToken, authorizeRole('admin', 'receptionist'), releaseBed);

export default router;
