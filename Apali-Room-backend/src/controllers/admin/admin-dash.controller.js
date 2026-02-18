import Admin from "../../models/Admin.js";
import {uploadOnCloudinary} from "../../utils/cloudinary.js";

const getMyProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin._id).populate("role")
    .select("-password");

    return res.status(200).json(admin);
  } catch (error) {
    return res.status(500).json({message: "Internal server error"});
  }
};

const updateProfile = async (req, res) => {
  try {
    const {fullName, phone} = req.body;

    if (!fullName || !phone) {
      return res.status(404).json({message: "All feild are required"});
    }

    const admin = await Admin.findByIdAndUpdate(
      req.admin._id,
      {fullName, phone},
      {new: true},
    ).select("-password");

    return res.status(200).json({
      message: "Profile updated successfully",
      admin,
    });
  } catch (error) {
    return res.status(500).json({message: "Internal server error"});
  }
};

const uploadAvatar = async (req, res) => {
  try {
    const id = req.admin._id;

    const admin = await Admin.findById(id);
    if (!admin) {
      return res.status(404).json({message: "Admin not Found"});
    }
    if (req.file) {
      if (admin.avatarPublicId) {
        await cloudinary.uploader.destroy(admin.avatarPublicId);
      }

      const uploadedAvatar = await uploadOnCloudinary(req.file.path);

      if (!uploadedAvatar) {
        return res.status(400).json({
          message: "Avatar upload failed",
        });
      }

      admin.avatar = uploadedAvatar.secure_url;
      admin.avatarPublicId = uploadedAvatar.public_id;
    }

    await admin.save();

    return res.status(200).json({
      message: "Avatar updated successfully",
      admin,
    });
  } catch (error) {
    console.error("Error", error);
    return res.status(500).json({message: "Internal server error"});
  }
};




export {getMyProfile, updateProfile, uploadAvatar};
