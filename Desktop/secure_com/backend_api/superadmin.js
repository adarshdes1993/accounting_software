// Super Admin middleware and logic
// Only 'Prince' can access super admin features

const SUPER_ADMIN_USERNAME = 'Prince';
const SUPER_ADMIN_PASSWORD = 'supersecurepassword'; // Change to a strong password

function isSuperAdmin(req, res, next) {
  const { username, password } = req.body;
  if (username === SUPER_ADMIN_USERNAME && password === SUPER_ADMIN_PASSWORD) {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Forbidden: Super admin access only.' });
  }
}

module.exports = { isSuperAdmin, SUPER_ADMIN_USERNAME };
