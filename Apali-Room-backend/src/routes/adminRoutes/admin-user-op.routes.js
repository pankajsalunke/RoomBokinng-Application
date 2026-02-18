import {Router} from "express";
import adminAuth from "../../middleware/adminAuth.js";
import {
  getAllUsers,
  getUserById,
  searchUsers,
  toggleUserStatus,
} from "../../controllers/admin/admin-user-op.controller.js";
import { closeRoom, deleteRoom, getAllRequests, searchRooms} from  "../../controllers/admin/admin-room-op.controller.js"
import {  getAllRooms, getRoomByID } from "../../controllers/room-op.controller.js";

const router = Router();

router.use(adminAuth);

router.route("/get-all-users").get(getAllUsers);
router.route("/search").get(searchUsers)
router.route("/user/:id").get(getUserById);
router.route("/user/:id/status").patch(toggleUserStatus);

router.route("/room/get-all").get(getAllRooms)
router.route("/room/search").get(searchRooms)

router.route("/room/request").get(getAllRequests)

router.route("/room/close/:id").patch(closeRoom)
router.route("/room/delete/:id").delete(deleteRoom)

router.route("/room/:roomId").get(getRoomByID)

export default router;
