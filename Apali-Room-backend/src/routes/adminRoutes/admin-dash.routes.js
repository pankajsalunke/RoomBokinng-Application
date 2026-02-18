import {Router} from "express";
import adminAuth from "../../middleware/adminAuth.js";
import { getAdminDashboardStats } from "../../controllers/admin/admin-room-op.controller.js";
import { getMyProfile, updateProfile, uploadAvatar } from "../../controllers/admin/admin-dash.controller.js";
import uploadRoomImages from "../../middleware/multerConfig.js";

const router = Router();

router.use(adminAuth);

router.route("/update/profile").patch(updateProfile)
router.route("/update/avatar").patch(uploadRoomImages.single("avatar"),uploadAvatar)

router.route("/mydash").get(getMyProfile)

router.route("/stats").get(getAdminDashboardStats)


export default router;
