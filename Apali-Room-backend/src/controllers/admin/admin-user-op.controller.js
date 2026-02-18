import Users from "../../models/Users.js";

const getAllUsers = async (req, res) => {
  try {
    const users = await Users.find()
      .populate("role")
      .select("-password");

    return res.status(200).json({
      message: "All users fetched successfully",
      total: users.length,
      users,
    });
  } catch (error) {
    console.error("Get all users error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

const getUserById = async (req, res) => {
  try {
    const {id} = req.params;

    const user = await Users.findById(id)
      .populate("role")
      .select("-password");

    if (!user) {
      return res.status(404).json({message: "User not found"});
    }

    return res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    console.error("Get user error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

const toggleUserStatus = async (req, res) => {
  try {
    const {id} = req.params;

    const user = await Users.findById(id);

    if (!user) {
      return res.status(404).json({message: "User not found"});
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    return res.status(200).json({
      message: `User ${
        user.isBlocked ? "deactivated" : "activated"
      } successfully`,
      user,
    });
  } catch (error) {
    console.error("Toggle user status error:", error);
    return res.status(500).json({message: "Internal server error"});
  }
};

const searchUsers = async (req, res) => {
  try {
    const {query} = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const users = await Users.find({
      $or: [
        {fullName: {$regex: query, $options: "i"}},
        {email: {$regex: query, $options: "i"}},
      ],
    }).select("-password");

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export {getAllUsers, getUserById, toggleUserStatus, searchUsers};
