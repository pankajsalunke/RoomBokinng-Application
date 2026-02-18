import Room from "../../models/Room.js";
import RoomInterestRequest from "../../models/RoomInterestRequest.js";
import Users from "../../models/Users.js";

const closeRoom = async (req, res) => {
  try {
    const {id} = req.params;

    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({message: "Room not found"});
    }

    const updatedRoom = await Room.findByIdAndUpdate(
      id,
      {isActive: !room.isActive},
      {new: true},
    );

    return res.status(200).json({
      message: `Room ${
        updatedRoom.isActive ? "marked as available" : "marked as unavailable"
      } successfully`,
      updatedRoom,
    });
  } catch (error) {
    console.error("Close Room Error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

const deleteRoom = async (req, res) => {
  try {
    const {id} = req.params;

    const room = await Room.findByIdAndDelete(id);

    if (!room) {
      return res.status(404).json({message: "Room not found"});
    }

    if (room.images && room.images.length > 0) {
      for (const img of room.images) {
        await cloudinary.uploader.destroy(img.publicId);
      }
    }

    return res.status(200).json({
      message: "Room deleted successfully",
    });
  } catch (error) {
    console.error("Delete room error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

const getAllRequests = async (req, res) => {
  try {
    const {status} = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }

    const requests = await RoomInterestRequest.find(filter)
      .populate("room")
      .populate("seeker", "fullName email phone")
      .populate("owner", "fullName email phone")
      .sort({createdAt: -1});

    return res.status(200).json({
      total: requests.length,
      requests,
    });
  } catch (error) {
    return res.status(500).json({message: "Internal server error"});
  }
};

const getAdminDashboardStats = async (req, res) => {
  try {
    const totalUsers = await Users.countDocuments();
    const deactiveUsers = await Users.countDocuments({isBlocked: true});
    const activeUsers = await Users.countDocuments({isBlocked: false});

    const totalRooms = await Room.countDocuments();
    const activeRooms = await Room.countDocuments({isActive: true});
    const deactiveRooms = await Room.countDocuments({isActive: false});

    const totalRequests = await RoomInterestRequest.countDocuments();
    const pendingRequests = await RoomInterestRequest.countDocuments({
      status: "PENDING",
    });
    const acceptedRequests = await RoomInterestRequest.countDocuments({
      status: "ACCEPTED",
    });
    const rejectedRequests = await RoomInterestRequest.countDocuments({
      status: "REJECTED",
    });
    const cancelledRequests = await RoomInterestRequest.countDocuments({
      status: "CANCELLED",
    });

    return res.status(200).json({
      users: {
        totalUsers,
        activeUsers,
        deactiveUsers,
      },
      rooms: {
        totalRooms,
        activeRooms,
        deactiveRooms,
      },
      requests: {
        totalRequests,
        pendingRequests,
        acceptedRequests,
        rejectedRequests,
        cancelledRequests,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({message: "Internal server error"});
  }
};

const searchRooms = async (req, res) => {
  try {
    const {city, minRent, maxRent, gender, roomType, furnished, availableOnly} =
      req.query;

    const query = {
      
    };

    if (city) {
      query.city = {$regex: city, $options: "i"};
    }

    if (minRent || maxRent) {
      query.rent = {};
      if (minRent) query.rent.$gte = Number(minRent);
      if (maxRent) query.rent.$lte = Number(maxRent);
    }

    if (gender && gender !== "ANY") {
      query.preferredGender = gender;
    }

    if (roomType) {
      query.roomType = roomType;
    }

    if (furnished !== undefined) {
      query.furnished = furnished === "true";
    }

    if (availableOnly === "true") {
      query.availableSlots = {$gt: 0};
    }

    const rooms = await Room.find(query)
      .populate("owner", "name email")
      .sort({createdAt: -1});

    return res.status(200).json({
      message: "Rooms fetched successfully",
      total: rooms.length,
      filtersApplied: query,
      rooms,
    });
  } catch (error) {
    console.error("Search rooms error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export {closeRoom, deleteRoom, getAllRequests, getAdminDashboardStats,searchRooms};
