import crypto from 'node:crypto';

export const requestId = (req, res, next) => {
  req.id = crypto.randomUUID();
  res.setHeader('X-Request-Id', req.id);
  next();
};

export const globalLogger = (req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ID: ${req.id} - ${req.method} ${req.url}`);
  next();
};

export const corsConfig = (req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  next();
};
