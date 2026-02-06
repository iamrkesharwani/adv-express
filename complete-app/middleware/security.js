export const authenticate = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ error: 'No Token Provided' });
  req.user = {
    id: 1,
    name: 'R. Kesharwani',
    role: req.headers['x-role'] || 'guest',
  };
  next();
};

export const requireRole = (allowedRole) => {
  return (req, res, next) => {
    if (req.user && req.user.role === allowedRole) return next();
    res
      .status(403)
      .json({ error: `Access Denied: ${allowedRole} role required` });
  };
};
