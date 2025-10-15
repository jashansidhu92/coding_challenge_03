import Joi from "joi";

export const createTaskSchema = Joi.object({
  userId: Joi.string().trim().required(),
  title: Joi.string().trim().min(1).max(200).required(),
  priority: Joi.string().valid("low", "medium", "high").required(),
  status: Joi.string().valid("open", "in-progress", "completed").required(),
  dueDate: Joi.date().required(),
});
