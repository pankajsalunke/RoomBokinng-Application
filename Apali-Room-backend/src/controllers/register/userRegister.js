import bcrypt from "bcryptjs";
import User from "../../models/Users.js";
import UserRole from "../../models/UserRole.js";
import {uploadOnCloudinary} from "../../utils/cloudinary.js";

const registerUser = async (req, res) => {
  try {
    const {fullName, email, password, phone, gender, roleName} = req.body;

    if (!fullName || !email || !password || !roleName || !phone || !gender) {
      return res.status(400).json({
        message: "All required fields must be provided",
      });
    }

    if (roleName === "ADMIN") {
      return res.status(403).json({
        message: "Admin registration is not allowed",
      });
    }

    const existingUser = await User.findOne({email});
    if (existingUser) {
      return res.status(409).json({
        message: "User already registered with this email",
      });
    }

    const role = await UserRole.findOne({roleName});
    if (!role) {
      return res.status(400).json({
        message: "Invalid user role...",
      });
    }

    const localFilePath = req.file;

    if (!localFilePath) {
      return res.status(404).json({message: "local file path is required"});
    }

    const avatar = await uploadOnCloudinary(localFilePath.path);

    if (!avatar) {
      return res.status(404).json({
        message: "No response from cloudinary! file is required",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      phone,
      gender,
      avatar: avatar.secure_url,
      role: role._id,
    });

    return res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export {registerUser};
