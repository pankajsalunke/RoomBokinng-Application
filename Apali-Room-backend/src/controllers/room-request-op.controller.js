import mongoose from "mongoose";
import Room from "../models/Room.js";
import RoomInterestRequest from "../models/RoomInterestRequest.js";

const getAllsentRequsts = async (req, res) => {
  try {
    const id = req.user._id;
    const request = await RoomInterestRequest.find({seeker: id})
      .populate("room", "title city rent roomType images")
      .populate("owner", "name email phone")
      .sort({createdAt: -1});

    if (request.length === 0) {
      return res.status(404).json({
        message: "No sent requests found",
      });
    }

    return res.status(200).json({
      message: "Sent requests fetched successfully",
      count: request.length,
      request,
    });
  } catch (error) {
    console.error("Get Sent Requests Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getReceivedRequests = async (req, res) => {
  try {
    const ownerId = req.user._id;

    const requests = await RoomInterestRequest.find({
      owner: ownerId,
    })
      .populate("room", "title city rent roomType images")
      .populate("seeker", "fullName email phone")
      .populate("owner", "fullName email")
      .sort({createdAt: -1});

    if (requests.length === 0) {
      return res.status(404).json({
        message: "No received requests found",
      });
    }

    return res.status(200).json({
      message: "Received requests fetched successfully",
      count: requests.length,
      requests,
    });
  } catch (error) {
    console.error("Get Received Requests Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const sendRoomInterestRequest = async (req, res) => {
  try {
    const {roomId} = req.params;
    const seekerId = req.user._id;
    const {message} = req.body;

    if (!mongoose.Types.ObjectId.isValid(roomId)) {
      return res.status(400).json({message: "Invalid room ID"});
    }

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({message: "Room not found"});
    }

    if (room.owner.toString() === seekerId.toString()) {
      return res.status(400).json({
        message: "You cannot send request to your own room",
      });
    }

    const alreadySent = await RoomInterestRequest.findOne({
      room: roomId,
      seeker: seekerId,
      status: {$in: ["PENDING", "ACCEPTED"]},
    });

    if (alreadySent) {
      return res.status(409).json({
        message: "You have already sent a request for this room",
      });
    }

    const request = await RoomInterestRequest.create({
      room: roomId,
      seeker: seekerId,
      owner: room.owner,
      message,
      status: "PENDING",
    });

    return res.status(201).json({
      message: "Room interest request sent successfully",
      request,
    });
  } catch (error) {
    console.error("Send Room Request Error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

const acceptRequest = async (req, res) => {
  try {
    const {requestId} = req.params;

    if (!mongoose.Types.ObjectId.isValid(requestId)) {
      return res.status(400).json({message: "Invalid request ID"});
    }

    const request = await RoomInterestRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({message: "Request not found"});
    }

    if (request.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Only room owner can accept requests",
      });
    }

    if (request.status !== "PENDING") {
      return res.status(400).json({
        message: `Request already ${request.status}`,
      });
    }

    const room = await Room.findById(request.room);

    if (!room) {
      return res.status(404).json({message: "Room not found"});
    }

    if (room.availableSlots <= 0) {
      return res.status(400).json({
        message: "No available slots left",
      });
    }

    room.availableSlots -= 1;
    await room.save();

    request.status = "ACCEPTED";
    await request.save();

    return res.status(200).json({
      message: "Request accepted successfully",
      request,
    });
  } catch (error) {
    console.error("Accept Request Error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

const rejectRequest = async (req, res) => {
  try {
    const {requestId} = req.params;

    if (!mongoose.Types.ObjectId.isValid(requestId)) {
      return res.status(400).json({message: "Invalid request ID"});
    }

    const request = await RoomInterestRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({message: "Request not found"});
    }

    if (request.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Only room owner can reject requests",
      });
    }

    if (request.status !== "PENDING") {
      return res.status(400).json({
        message: `Request already ${request.status}`,
      });
    }

    request.status = "REJECTED";
    await request.save();

    return res.status(200).json({
      message: "Request rejected successfully",
      request,
    });
  } catch (error) {
    console.error("Reject Request Error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

const cancellRequest = async (req, res) => {
  try {
    const {requestId} = req.params;

    const request = await RoomInterestRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({message: "Request not found"});
    }

    if (request.seeker.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Only seeker can cancel this request",
      });
    }

    if (request.status !== "PENDING") {
      return res.status(400).json({
        message: "Only pending requests can be cancelled",
      });
    }

    request.status = "CANCELLED";
    await request.save();

    return res.status(200).json({
      message: "Request cancelled successfully",
      request,
    });
  } catch (error) {
    console.error("Cancel Request Error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

export {
  getAllsentRequsts,
  getReceivedRequests,
  sendRoomInterestRequest,
  acceptRequest,
  rejectRequest,
  cancellRequest,
};
