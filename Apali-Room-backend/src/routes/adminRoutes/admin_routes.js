import {Router} from "express";
import {
  adminLogin,
  registerAdmin,
} from "../../controllers/register/admin.controller.js";
import uploadRoomImages from "../../middleware/multerConfig.js";

const router = Router();

router
  .route("/register")
  .post(uploadRoomImages.single("avatar"), registerAdmin);

router.route("/login").post(adminLogin);

export default router;
