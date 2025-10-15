import { Router } from "express";
import { createTask, deleteTasksByUser } from "../controllers/taskController";
import { validate } from "../../../middleware/validate";
import { createTaskSchema } from "../validation/task.validation";

const router = Router();

router.post("/", validate(createTaskSchema), createTask);

router.delete("/user/:userId", deleteTasksByUser);

export default router;
