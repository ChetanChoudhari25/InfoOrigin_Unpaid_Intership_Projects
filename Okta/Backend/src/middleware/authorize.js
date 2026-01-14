// src/middleware/authorize.js
module.exports = function authorize(requiredScope) {
  return (req, res, next) => {
    const scopes = req.userScopes || [];
    if (!scopes.includes(requiredScope)) {
      return res.status(403).json({ message: 'Insufficient scope' });
    }
    next();
  };
};

// module.exports = function authorize(...requiredScopes) {
//   return (req, res, next) => {
//     const scopes = req.userScopes || [];
//     const hasAccess = requiredScopes.some(scope => scopes.includes(scope));
//     if (!hasAccess) {
//       return res.status(403).json({ message: 'Insufficient scope' });
//     }
//     next();
//   };
// };