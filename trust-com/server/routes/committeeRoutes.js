import express from 'express';
import {
  createCommittee,
  getCommittees,
  getCommitteeById,
} from '../controllers/committeeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/').get(getCommittees).post(createCommittee);
router.get('/:id', getCommitteeById);

export default router;
