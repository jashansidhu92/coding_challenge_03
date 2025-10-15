
import * as repo from "../src/api/v1/repository/firestoreRepository";
import * as taskService from "../src/api/v1/services/taskService";
import { db } from "../src/config/firebaseConfig";

jest.mock("../src/api/v1/repository/firestoreRepository");
jest.mock("../src/config/firebaseConfig", () => ({
  db: { runTransaction: jest.fn((fn: any) => fn({})) },
}));

describe("taskService.createTask", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should create a task and return created task with timestamps", async () => {
    // Arrange
    const mockInput = {
      userId: "user123",
      title: "Finish API Challenge",
      priority: "high",
      status: "open",
      dueDate: new Date(),
    };

    const mockRepoResponse = {
      id: "task001",
      ...mockInput,
    };

    (repo.createDocument as jest.Mock).mockResolvedValue(mockRepoResponse);

    // Act
    const result = await taskService.createTask(mockInput as any);

    // Assert
    expect(repo.createDocument).toHaveBeenCalledWith(
      "tasks",
      expect.objectContaining({
        userId: "user123",
        title: "Finish API Challenge",
        priority: "high",
        status: "open",
      })
    );

    expect(result).toHaveProperty("id", "task001");
    expect(result).toHaveProperty("createdAt");
    expect(result).toHaveProperty("updatedAt");
    expect(result.createdAt).toBeInstanceOf(Date);
    expect(result.updatedAt).toBeInstanceOf(Date);
  });

  it("should throw an error if repository fails", async () => {
    (repo.createDocument as jest.Mock).mockRejectedValue(new Error("Firestore failed"));

    await expect(
      taskService.createTask({
        userId: "u123",
        title: "Test error",
        priority: "low",
        status: "open",
        dueDate: new Date(),
      } as any)
    ).rejects.toThrow("Firestore failed");
  });
});

describe("taskService.deleteTasksByUserId (extension)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should delete all tasks in a Firestore transaction", async () => {
    (repo.deleteDocumentsByFieldValues as jest.Mock).mockResolvedValue(4);

    const result = await taskService.deleteTasksByUserId("u123");

    expect(db.runTransaction).toHaveBeenCalled();
    expect(repo.deleteDocumentsByFieldValues).toHaveBeenCalledWith(
      "tasks",
      "userId",
      ["u123"],
      expect.any(Object)
    );

    expect(result).toEqual({ deleted: 4 });
  });

  it("should throw error if userId is missing", async () => {
    await expect(taskService.deleteTasksByUserId("")).rejects.toThrow("userId is required");
  });

  it("should throw error if Firestore transaction fails", async () => {
    (db.runTransaction as jest.Mock).mockRejectedValueOnce(new Error("Transaction failed"));

    await expect(taskService.deleteTasksByUserId("u999")).rejects.toThrow("Transaction failed");
  });
});
