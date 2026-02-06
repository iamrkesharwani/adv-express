import express from 'express';
const router = express.Router();

router.post('/login', (req, res) => res.send('Login Logic'));
router.post('/register', (req, res) => res.send('Registration Logic'));

export default router;
