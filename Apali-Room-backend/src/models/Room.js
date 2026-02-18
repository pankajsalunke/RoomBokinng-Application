import mongoose from "mongoose";

const roomImageSchema = new mongoose.Schema({
  imageUrl: {
    type: String,
    required: true,
  },
  publicId: {
    type: String,
    required: true,
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

const roomSchema = new mongoose.Schema(
  {
    images: [roomImageSchema],

    address: {type: String},
    availableSlots: {
      type: Number,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    coupleFriendly: {type: Boolean, default: false},
    description: {type: String},
    furnished: {type: Boolean, default: false},
    isActive: {type: Boolean, default: true},
    pincode: {type: String},
    preferredGender: {
      type: String,
      enum: ["BOYS", "ANY", "GIRLS"],
      default: "BOYS",
    },
    rent: {type: Number},
    state: {type: String},
    title: {type: String},
    totalCapacity: {type: Number, required: true},
    
    roomType: {
      type: String,
      enum: [
        "FLAT",
        "PG",
        "HOSTEL",
        "PRIVATE",
        "SHARED",
        "SINGLE",
        "ONE_BHK",
        "TWO_BHK",
        "RK",
      ],
      default: "RK",
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    joiningDate: {
      type: Date,
    },
  },
  {timestamps: true},
);

export default mongoose.model("Room", roomSchema);
