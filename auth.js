function auth(req, res, next) {

  const token = req.headers.authorization;

  const user = db.users.find(
    u => u.token === token
  );

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }

  req.user = user

  next();
}




