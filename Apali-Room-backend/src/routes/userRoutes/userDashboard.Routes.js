import {Router} from "express";
import userAuth from "../../middleware/userAuth.js";
import {
  getOwnerRooms,
  updateUserProfile,
  // userLogout,
  userProfile,
} from "../../controllers/user.controller.js";
import uploadRoomImages from "../../middleware/multerConfig.js"; 

const router = Router();

router.use(userAuth);

router.route("/dash").get(userProfile);

router
  .route("/update")
  .patch(uploadRoomImages.single("avatar"), updateUserProfile);

// router.route("/logout").post(userLogout);

router.route("/rooms").get(getOwnerRooms);
export default router;
