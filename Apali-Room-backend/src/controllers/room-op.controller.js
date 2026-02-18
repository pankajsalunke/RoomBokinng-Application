import mongoose from "mongoose";
import Room from "../models/Room.js";
import {uploadOnCloudinary} from "../utils/cloudinary.js";
import {v2 as cloudinary} from "cloudinary";

const createRoomVacancy = async (req, res) => {
  try {
    const {
      address,
      availableSlots,
      city,
      coupleFriendly,
      description,
      furnished,
      isActive,
      pincode,
      preferredGender,
      rent,
      state,
      title,
      totalCapacity,
      roomType,
      joiningDate,
    } = req.body;

    if (!city || !availableSlots || !totalCapacity || !roomType) {
      return res.status(400).json({
        message: "Required fields are missing",
      });
    }

    if (availableSlots > totalCapacity) {
      return res.status(400).json({
        message: "Available slots cannot be greater than total capacity",
      });
    }

    const images = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const cloudinaryResponse = await uploadOnCloudinary(file.path);

        if (cloudinaryResponse) {
          images.push({
            imageUrl: cloudinaryResponse.secure_url,
            publicId: cloudinaryResponse.public_id,
          });
        }
      }
    }

    if (!images) {
      return res.status(404).json({message: "images not found"});
    }

    const room = await Room.create({
      address,
      availableSlots,
      city,
      coupleFriendly,
      description,
      furnished,
      isActive: isActive ?? true,
      pincode,
      preferredGender,
      rent,
      state,
      title,
      totalCapacity,
      roomType,
      joiningDate,
      images,
      owner: req.user._id,
    });

    return res.status(201).json({
      message: "Room vacancy created successfully",
      room,
    });
  } catch (error) {
    console.error("Create Room Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find().populate("owner", "fullName email phone");

    if (!rooms) {
      return res.status(404).json({
        message: "Rooms are not FOund",
      });
    }

    // const activedRooms = rooms.filter((r) => r.status === isActive)

    return res.status(200).json({message: "rooms found", rooms});
  } catch (error) {
    console.error("Error while fetching ROOM:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getRoomByID = async (req, res) => {
  try {
    const {roomId} = req.params;

    if (!roomId) {
      return res.status(404).json({message: "Cannot fide room with this ID"});
    }

    const room = await Room.findOne({_id: roomId}).populate(
      "owner",
      "fullName email phone",
    );

    if (!room) {
      return res.status(404).json({message: "room not found"});
    }

    return res.status(200).json({message: "room is found", room});
  } catch (error) {
    console.error("Error while fetching ROOM:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getRoomsByCity = async (req, res) => {
  try {
    const {city} = req.params;

    if (!city) {
      return res.status(400).json({
        message: "City is required",
      });
    }

    const rooms = await Room.find({
      city: {$regex: city, $options: "i"},
      isActive: true,
    }).populate("owner", "fullName email");

    if (rooms.length === 0) {
      return res.status(404).json({
        message: "No rooms found in this city",
      });
    }

    return res.status(200).json({
      message: "Rooms fetched successfully",
      total: rooms.length,
      rooms,
    });
  } catch (error) {
    console.error("Error fetching rooms by city:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};



const updateRoomVacancy = async (req, res) => {
  try {
    const {id} = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid room ID",
      });
    }

    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({message: "Room not found"});
    }

    if (room.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this room",
      });
    }

    const fieldsToUpdate = [
      "address",
      "availableSlots",
      "city",
      "coupleFriendly",
      "description",
      "furnished",
      "isActive",
      "pincode",
      "preferredGender",
      "rent",
      "state",
      "title",
      "totalCapacity",
      "roomType",
      "joiningDate",
    ];

    fieldsToUpdate.forEach((field) => {
      if (req.body[field] !== undefined) {
        room[field] = req.body[field];
      }
    });

    if (room.availableSlots > room.totalCapacity) {
      return res.status(400).json({
        message: "Available slots cannot be greater than total capacity",
      });
    }

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploaded = await uploadOnCloudinary(file.path);

        if (uploaded) {
          room.images.push({
            imageUrl: uploaded.secure_url,
            publicId: uploaded.public_id,
          });
        }
      }
    }

    await room.save();

    return res.status(200).json({
      message: "Room vacancy updated successfully",
      room,
    });
  } catch (error) {
    console.error("Update Room Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const deleteRoomImages = async (req, res) => {
  try {
    const {roomId} = req.params;
    const {imageIds} = req.body;

    if (!mongoose.Types.ObjectId.isValid(roomId)) {
      return res.status(400).json({message: "Invalid room ID"});
    }

    if (!imageIds || imageIds.length === 0) {
      return res.status(400).json({message: "No images selected for deletion"});
    }

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({message: "Room not found"});
    }

    if (room.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({message: "Not authorized"});
    }

    const imagesToDelete = room.images.filter(
      (img) =>
        imageIds.includes(img._id.toString()) ||
        imageIds.includes(img.publicId),
    );

    for (const img of imagesToDelete) {
      await cloudinary.uploader.destroy(img.publicId);
    }

    room.images = room.images.filter(
      (img) =>
        !imageIds.includes(img._id.toString()) &&
        !imageIds.includes(img.publicId),
    );

    await room.save();

    return res.status(200).json({
      message: "Room images deleted successfully",
      room,
    });
  } catch (error) {
    console.error("Delete Room Images Error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

// const deleteRoom = async (req, res) => {
//   try {
//     const {id} = req.params;

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({message: "Invalid room ID"});
//     }

//     const room = await Room.findById(id);

//     if (!room) {
//       return res.status(404).json({message: "Room not found"});
//     }

//     if (room.owner.toString() !== req.user._id.toString()) {
//       return res.status(403).json({message: "Not authorized"});
//     }

//     if (room.images && room.images.length > 0) {
//       for (const img of room.images) {
//         await cloudinary.uploader.destroy(img.publicId);
//       }
//     }

//     await room.deleteOne();

//     return res.status(200).json({
//       message: "Room and images deleted successfully",
//     });
//   } catch (error) {
//     console.error("Delete Room Error:", error);
//     return res.status(500).json({message: "Internal server error"});
//   }
// };

const closeRoom = async (req, res) => {
  try {
    const {id} = req.params;
    console.log(id);
    

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({message: "Invalid room ID"});
    }

    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({message: "Room not found"});
    }

    if (room.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({message: "Not authorized"});
    }

    room.isActive = false;
    room.availableSlots = 0;
    await room.save();

    return res.status(200).json({
      message: "Room closed successfully",
      room,
    });
  } catch (error) {
    console.error("Close Room Error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

export {
  createRoomVacancy,
  getAllRooms,
  getRoomByID,
  getRoomsByCity,
 
  updateRoomVacancy,
  deleteRoomImages,
  closeRoom,
};
