import express from 'express';
const adminApp = express();

adminApp.set('title', 'Admin Panel');

adminApp.use((req, res, next) => {
  console.log('ADMIN-APP SECURITY LOG');
  next();
});

adminApp.get('/dashboard', (req, res) => {
  res.send(`Welcome to the ${adminApp.get('title')}`);
});

adminApp.on('mount', (parent) => {
  console.log(`Admin app mounted at: ${adminApp.mountpath}`);
});

export default adminApp;
