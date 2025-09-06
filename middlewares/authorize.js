const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(HttpError(403, "Forbidden"));
    }
    next();
  };
};

export default authorize;
