import express from 'express';
import {
  getDashboardStats,
  getMembers,
  getVerificationStats,
  getComplaintsStats,
  getAnalytics,
} from '../controllers/dataController.js';
import { getCommittees } from '../controllers/committeeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/dashboard', getDashboardStats);
router.get('/members', getMembers);
router.get('/savings-groups', getCommittees);
router.get('/verification', getVerificationStats);
router.get('/complaints', getComplaintsStats);
router.get('/analytics', getAnalytics);

export default router;
