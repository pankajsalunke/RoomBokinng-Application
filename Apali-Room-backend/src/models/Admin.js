import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    avatar: {
      type: String,
      required: true,
    },
    avatarPublicId: {
      type: String,
    },

    password: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
    },

    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserRole",
      required: true,
    },

    permissions: {
      manageUsers: {type: Boolean, default: true},
      manageRooms: {type: Boolean, default: true},
      manageRequests: {type: Boolean, default: true},
      viewDashboard: {type: Boolean, default: true},
    },

    lastLogin: Date,
  },
  {timestamps: true},
);

export default mongoose.model("Admin", adminSchema);
