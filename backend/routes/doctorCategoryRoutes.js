import express from 'express';
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  assignDoctorToCategory,
  getDoctorsByCategory,
} from '../controllers/doctorCategoryController.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticateToken, authorizeRole('admin'), createCategory);
router.get('/', authenticateToken, getAllCategories);
router.get('/:id', authenticateToken, getCategoryById);
router.get('/:id/doctors', authenticateToken, getDoctorsByCategory);
router.post('/:id/assign-doctor', authenticateToken, authorizeRole('admin'), assignDoctorToCategory);

export default router;
