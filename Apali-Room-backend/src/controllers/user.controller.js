import Room from "../models/Room.js";
import Users from "../models/Users.js";
import {uploadOnCloudinary} from "../utils/cloudinary.js";
import {v2 as cloudinary} from "cloudinary";

const userProfile = async (req, res) => {
  res.json(req.user);
};

const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user._id;

    const {fullName, phone, gender} = req.body;

    const user = await Users.findById(userId);

    if (!user) {
      return res.status(404).json({message: "User not found"});
    }

    if (fullName !== undefined) user.fullName = fullName;
    if (phone !== undefined) user.phone = phone;
    if (gender !== undefined) user.gender = gender;

    if (req.file) {
      if (user.avatarPublicId) {
        await cloudinary.uploader.destroy(user.avatarPublicId);
      }

      const uploadedAvatar = await uploadOnCloudinary(req.file.path);

      if (!uploadedAvatar) {
        return res.status(400).json({
          message: "Avatar upload failed",
        });
      }

      user.avatar = uploadedAvatar.secure_url;
      user.avatarPublicId = uploadedAvatar.public_id;
    }

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// const userLogout = async (req, res) => {
//   try {
//     res.clearCookie("token", {
//       httpOnly: true,
//       secure: true,
//     });

//     return res.status(200).json({
//       message: "Logout successful",
//     });
//   } catch (error) {
//     console.error("Logout Error:", error);
//     return res.status(500).json({
//       message: "Internal server error",
//     });
//   }
// };

const getOwnerRooms = async (req, res) => {
  try {
    const ownerId = req.user.id; 

    const rooms = await Room.find({owner: ownerId});

    if (!rooms.length) {
      return res.status(404).json({
        success: false,
        message: "No rooms found for this owner",
      });
    }

    res.status(200).json({
      success: true,
      count: rooms.length,
      data: rooms,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch rooms",
      error: error.message,
    });
  }
};

export {userProfile, updateUserProfile, getOwnerRooms,
  // userLogout
};
