import express from 'express';
const router = express.Router();
router.get('/', (req, res) => res.send('All Comments'));
export default router;
