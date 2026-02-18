import jwt from "jsonwebtoken";
import User from "../models/Users.js";

const userAuth = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        message: "Access denied. No token provided",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).populate(
      "role",
      "roleName",
    );

    if (!user) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        message: "Your account is blocked",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export default userAuth;
