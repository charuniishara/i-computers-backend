import jwt from "jsonwebtoken";

export default function authenticateUser(req, res, next) {
  const header = req.header("authorization");

  if (header != null) {
    const token = header.replace("Bearer ", "");

    jwt.verify(token, "com99#12@", (err, decoded) => {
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
