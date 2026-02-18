import mongoose from "mongoose";

const userRoleSchema = new mongoose.Schema(
  {
    roleName: {
      type: String,
      required: true,
      unique: true,
      enum: [
        "ROOM_SEEKER",
        "ROOM_OWNER",
        "STUDENT",
        "ROOMMATE_FINDER",
        "ADMIN"
      ]
    },
  },
  { timestamps: true }
);

export default mongoose.model("UserRole", userRoleSchema);
