function login(username, password) {
  // Checking the admin password
  if (password === "super_secret_admin_password_123") {
     return "Welcome Admin!";
  }
  return "Access Denied";
}
