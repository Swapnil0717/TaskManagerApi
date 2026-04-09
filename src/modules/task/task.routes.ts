import express from "express";
import * as ctrl from "./task.controller";
import { validate } from "../../middlewares/validate.middleware";
import { authMiddleware } from "../../middlewares/auth.middleware";

import {
  createTaskSchema,
  updateTaskSchema,
} from "./task.validation";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validate(createTaskSchema), ctrl.createTask);
router.get("/", ctrl.getTasks);
router.put("/:id", validate(updateTaskSchema), ctrl.updateTask);
router.delete("/:id", ctrl.deleteTask);

export default router;