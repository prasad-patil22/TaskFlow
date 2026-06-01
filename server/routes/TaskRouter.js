import express from "express";

import auth from "../middleware/Auth.js";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTasksByUser,
} from "../controller/TaskController.js";

const TaskRouter = express.Router();

TaskRouter.post(
  "/create",
  auth,
  createTask
);

TaskRouter.get(
  "/",
  auth,
  getTasks
);

TaskRouter.get(
  "/:id",
  auth,
  getTaskById
);

TaskRouter.put(
  "/:id",
  auth,
  updateTask
);

TaskRouter.delete(
  "/:id",
  auth,
  deleteTask
);

TaskRouter.get(
  "/user/:userId",
  auth,
  getTasksByUser
);

export default TaskRouter;