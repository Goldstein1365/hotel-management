import jwt, { decode } from "jsonwebtoken";

export const protect = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer") ? header.split(" ")[1] : null;
  
  if (!token) return res.status(401).json({message: "Not Authorized"});

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = {id: decoded.id, role: decoded.role};
    next();
  } catch (error) {
    return res.status(401).json({message: "Invalid/expired token"})
  }
};

export const restrictTo = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) {
    return res.status(403).json({ message: "Forbidden: insufficient role" });
  }
  next();
};
