import { Router } from "express";
import { login } from "./auth.controller";
import { upload } from "../../middleware/multer";
import { validate } from "../../middleware/validate";
import { loginSchema } from "./auth.validation";

const router = Router();

router.post("/login", upload.none(), validate(loginSchema), login);

export default router;
  