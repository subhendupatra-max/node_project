import { Router } from "express";
import authRoutes from "../../modules/auth/auth.routes";;
// Future v2 imports
// import userRoutesV2 from "./v2/user.routes";
// import authRoutesV2 from "./v2/auth.routes";

const router = Router();

// Version 1 routes
router.use("/v1/auth", authRoutes);

// Version 2 routes (when ready)
// router.use("/v2/users", userRoutesV2);
// router.use("/v2/auth", authRoutesV2);

export default router;
