const jwt = require('jsonwebtoken');

exports.protect = (req, res,next) => {
  const token = req.headers.authorization?.split(" ")[1];
    //console.log("Token received from client:", token); 
  if (!token) return res.status(401).json({ message: "Not authorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded JWT:", decoded);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Token invalid" });
  }
};