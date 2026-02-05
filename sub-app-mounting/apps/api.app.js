import express from 'express';
const apiApp = express();

apiApp.use((req, res, next) => {
  console.log('API Sub-App Middleware Triggered');
  next();
});

apiApp.get('/', (req, res) => {
  res.json({ message: 'Hello from API Sub-Application' });
});

export default apiApp;
