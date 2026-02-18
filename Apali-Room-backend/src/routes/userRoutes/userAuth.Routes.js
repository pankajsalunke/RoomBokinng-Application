import {Router} from "express";
import {registerUser} from "../../controllers/register/userRegister.js";
import {userLogin} from "../../controllers/login/userLogin.js";
import uploadRoomImages from "../../middleware/multerConfig.js";

const router = Router();

router.route("/register").post(uploadRoomImages.single("avatar"), registerUser);


router.route("/login").post(userLogin);

export default router;
