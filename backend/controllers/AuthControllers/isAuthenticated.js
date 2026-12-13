const isAuthenticated = (_req, res) => {
  return res.json({ success: true, message: "User is authenticated" });
};

export default isAuthenticated;