import { createTask, deleteTasksByUser } from "../src/api/v1/controllers/taskController";
import * as taskService from "../src/api/v1/services/taskService";
import { HTTP_STATUS } from "../src/constants/httpConstants";

jest.mock("../src/api/v1/services/taskService");

const mockRes = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

const mockNext = () => jest.fn();

describe("taskController.createTask", () => {
  it("returns 201 with created task", async () => {
    const req: any = { body: { userId: "u1", title: "T", priority: "low", status: "open", dueDate: new Date() } };
    const res = mockRes();
    const next = mockNext();

    (taskService.createTask as jest.Mock).mockResolvedValue({ id: "abc", ...req.body });

    await createTask(req, res, next);

    expect(taskService.createTask).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
    expect(res.json).toHaveBeenCalledWith({ id: "abc", ...req.body });
    expect(next).not.toHaveBeenCalled();
  });

  it("calls next on error", async () => {
    const req: any = { body: {} };
    const res = mockRes();
    const next = mockNext();

    (taskService.createTask as jest.Mock).mockRejectedValue(new Error("boom"));

    await createTask(req, res, next);
    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });
});

describe("taskController.deleteTasksByUser (extension)", () => {
  it("returns 200 with deleted count", async () => {
    const req: any = { params: { userId: "u1" } };
    const res = mockRes();
    const next = mockNext();

    (taskService.deleteTasksByUserId as jest.Mock).mockResolvedValue({ deleted: 3 });

    await deleteTasksByUser(req, res, next);

    expect(taskService.deleteTasksByUserId).toHaveBeenCalledWith("u1");
    expect(res.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
    expect(res.json).toHaveBeenCalledWith({ deleted: 3 });
  });

  it("400 if missing userId", async () => {
    const req: any = { params: {} };
    const res = mockRes();
    const next = mockNext();

    await deleteTasksByUser(req, res, next);

    expect(res.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
    expect(res.json).toHaveBeenCalledWith({ error: "userId is required" });
  });
});
