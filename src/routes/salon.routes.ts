import { Router } from 'express';
import {
  getProcedures,
  createProcedure,
  getSpecialists,
  createSpecialist,
  getCertificates,
  deleteSpecialist,
  deleteProcedure,
} from '../controllers/salon.controller.js';
import { authenticateToken, requireAdmin } from '../middlewares/auth.middleware.js';
import { upload } from '../middlewares/upload.js';

const router = Router();

router.get('/procedures', getProcedures);
router.post('/procedures', authenticateToken, requireAdmin, upload.single('image'), createProcedure);

router.get('/specialists', getSpecialists);
router.post('/specialists', authenticateToken, requireAdmin, upload.single('image'), createSpecialist);

router.get('/certificates', getCertificates);

router.delete('/specialists/:id', authenticateToken, requireAdmin, deleteSpecialist);
router.delete('/procedures/:id', authenticateToken, requireAdmin, deleteProcedure);

export default router;
