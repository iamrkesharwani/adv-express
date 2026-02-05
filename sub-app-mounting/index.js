import express from 'express';
import apiApp from './apps/api.app.js';
import adminApp from './apps/admin.app.js';

const mainApp = express();

mainApp.set('siteName', 'App Name');

mainApp.use('/api/v1', apiApp);
mainApp.use('/admin', adminApp);

mainApp.get('/', (req, res) => {
  res.send(`Welcome to ${mainApp.get('siteName')}.`);
});

mainApp.listen(3000, () => console.log('Server running on port 3000'));
