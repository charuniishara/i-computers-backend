import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export default function authenticateUser(req, res, next) {
  const header = req.header("authorization");

  if (header != null) {
    const token = header.replace("Bearer ", "");

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (decoded == null) {
        res.status(401).json({ message: "Invalid or expire token" });
      } else {
        req.user = decoded;
        next();
      }
    });
  } else {
    next();
  }
}
