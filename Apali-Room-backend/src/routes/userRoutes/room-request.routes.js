import {Router} from "express";

import userAuth from "../../middleware/userAuth.js";
import {
  acceptRequest,
  cancellRequest,
  getAllsentRequsts,
  getReceivedRequests,
  rejectRequest,
  sendRoomInterestRequest,
} from "../../controllers/room-request-op.controller.js";

const router = Router();

router.use(userAuth);

router.route("/get-sent-request").get(getAllsentRequsts);
router.route("/get-recived-request").get(getReceivedRequests);
router.route("/:roomId/send-intrest").post(sendRoomInterestRequest);
router.route("/accept/:requestId").patch(acceptRequest);
router.route("/reject/:requestId").patch(rejectRequest);
router.route("/cancel/:requestId").patch(cancellRequest);
export default router;
