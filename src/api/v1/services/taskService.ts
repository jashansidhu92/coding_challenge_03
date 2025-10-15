import { Task } from "../models/taskModel";
import * as repo from "../repository/firestoreRepository";
import { db } from "../../../config/firebaseConfig";

export async function createTask(payload: Task): Promise<Task> {
  const now = new Date();

  const dataToCreate: Task = {
    userId: payload.userId,
    title: payload.title,
    priority: payload.priority,
    status: payload.status,
    dueDate: new Date(payload.dueDate),
    createdAt: now,
    updatedAt: now,
  };

  const created = await repo.createDocument<Task>("tasks", dataToCreate);
  return created; 
}

export async function deleteTasksByUserId(userId: string): Promise<{ deleted: number }> {
  if (!userId) throw new Error("userId is required");

  const result = await db.runTransaction(async (tx: unknown) => {
    const deletedCount = await repo.deleteDocumentsByFieldValues(
      "tasks",
      "userId",
      [userId],
      tx 
    );
    return deletedCount as number;
  });

  return { deleted: result };
}
