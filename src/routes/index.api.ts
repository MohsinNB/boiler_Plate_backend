import express from "express";
import { authRoute } from "../modules/usersAuth/auth.route";
import { userRoute } from "../modules/usersAuth/user.route";

const router = express.Router();

router.use("/auth", authRoute);
router.use("/user", userRoute);

export default router;
