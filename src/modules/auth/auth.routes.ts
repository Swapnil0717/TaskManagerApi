import express from "express";
import * as ctrl from "./auth.controller";
import { validate } from "../../middlewares/validate.middleware";
import { authMiddleware } from "../../middlewares/auth.middleware";

import {
  signupSchema,
  loginSchema,
  refreshTokenSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "./auth.validation";

const router = express.Router();


router.post("/signup", validate(signupSchema), ctrl.signup);
router.post("/login", validate(loginSchema), ctrl.login);
router.post("/refresh-token", validate(refreshTokenSchema), ctrl.refreshToken);
router.post("/logout", authMiddleware, ctrl.logout);

router.get("/verify-email", ctrl.verify);

router.post("/forgot-password", validate(forgotPasswordSchema), ctrl.forgot);
router.post("/reset-password", validate(resetPasswordSchema), ctrl.reset);

export default router;