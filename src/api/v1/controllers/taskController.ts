import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as taskService from "../services/taskService";

export async function createTask(req: Request, res: Response, next: NextFunction) {
  try {
    const created = await taskService.createTask(req.body);
    return res.status(HTTP_STATUS.CREATED).json(created);
  } catch (err) {
    return next(err);
  }
}

export async function deleteTasksByUser(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "userId is required" });
    }

    const result = await taskService.deleteTasksByUserId(userId);
    return res.status(HTTP_STATUS.OK).json(result);
  } catch (err) {
    return next(err);
  }
}
