const checkRole = (role) => (req, res, next) => {
  if (req.user.role === role || req.user.role === "superadmin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied" });
  }
};
