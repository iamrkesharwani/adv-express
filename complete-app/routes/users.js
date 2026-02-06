import express from 'express';
import { authenticate, requireRole } from '../middleware/security.js';
const router = express.Router();

router.param('id', (req, res, next, id) => {
  console.log(`Fetching data for user ID: ${id}`);
  req.targetUser = { id, name: `User_${id}` };
  next();
});

router.get('/:id', authenticate, requireRole('admin'), (req, res) => {
  res.json({
    currentUser: req.user,
    requestedProfile: req.targetUser,
  });
});

export default router;
