import { Router } from "express";
import { createPermissionController, getPermissionsController } from "./permission.controller";

const router = Router();

router.post("/", createPermissionController);
router.get("/", getPermissionsController);

export default router;
