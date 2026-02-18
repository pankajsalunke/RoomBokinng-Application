import {Router} from "express";

import userAuth from "../../middleware/userAuth.js";
import {
  closeRoom,
  createRoomVacancy,
  deleteRoomImages,
  getAllRooms,
  getRoomByID,
  getRoomsByCity,
  updateRoomVacancy,
} from "../../controllers/room-op.controller.js";
import uploadRoomImages from "../../middleware/multerConfig.js";

const router = Router();

router.route("/get-rooms").get(getAllRooms);

router.route("/city/:city").get(getRoomsByCity);
router.route("/:roomId").get(getRoomByID);

router.use(userAuth);

router
  .route("/create-room")
  .post(uploadRoomImages.array("images", 5), createRoomVacancy);

router
  .route("/update/:id")
  .patch(uploadRoomImages.array("images", 5), updateRoomVacancy);

router.route("/:roomId/delete-images").patch(deleteRoomImages);

router.route("/:id/delete").delete(closeRoom);

export default router;
