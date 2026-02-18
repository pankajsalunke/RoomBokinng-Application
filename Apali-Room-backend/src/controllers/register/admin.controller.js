import bcrypt from "bcryptjs";
import Admin from "../../models/Admin.js";
import UserRole from "../../models/UserRole.js";
import jwt from "jsonwebtoken";
import {uploadOnCloudinary} from "../../utils/cloudinary.js";

const registerAdmin = async (req, res) => {
  try {
    const {fullName, email, password, phone} = req.body;

    if (!fullName || !email || !password || !phone) {
      return res.status(400).json({
        message: "All required fields must be provided",
      });
    }

    const existingAdmin = await Admin.findOne({email});
    if (existingAdmin) {
      return res.status(409).json({
        message: "Admin already exists with this email",
      });
    }

    const adminRole = await UserRole.findOne({roleName: "ADMIN"});
    if (!adminRole) {
      return res.status(500).json({
        message: "ADMIN role not found. Please create roles first.",
      });
    }

    const localFilePath = req.file;
    if (!localFilePath) {
      return res.status(404).json({message: "local file path is required"});
    }

    const avatar = await uploadOnCloudinary(localFilePath.path);
    if (!avatar) {
      return res.status(404).json({message: "cloudinary url path is required"});
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      fullName,
      email,
      password: hashedPassword,
      phone,
      avatar: avatar.secure_url,
      role: adminRole._id,
      permissions: {
        manageUsers: true,
        manageRooms: true,
        manageRequests: true,
        viewDashboard: true,
      },
    });

    if (!admin) {
      return res.status(401).json({message: "error while registering admin!"});
    }

    return res.status(201).json({
      message: "Admin registered successfully",
      admin,
    });
  } catch (error) {
    console.error("Admin register error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const adminLogin = async (req, res) => {
  try {
    const {email, password} = req.body;

    if (!email || !password) {
      return res.status(400).json({message: "All fields are required"});
    }

    const admin = await Admin.findOne({email}).populate("role");

    if (!admin) {
      return res.status(404).json({message: "Admin Not Found"});
    }

    if (admin.role.roleName === "ROOM_SEEKER") {
      return res.status(403).json({
        message: "user`s login not allowed here",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid eamil or password",
      });
    }

    const adminToken = jwt.sign(
      {
        adminId: admin._id,
        role: admin.role.roleName,
      },
      process.env.JWT_SECRET,
      {expiresIn: "7d"},
    );

    return res.status(200).json({
      message: "Login successful",
      adminToken,
      admin,
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export {registerAdmin, adminLogin};
