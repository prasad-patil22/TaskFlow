import express from "express";

import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  changePassword,
  getAllUsers,
} from "../controller/UserController.js";

import auth from "../middleware/Auth.js";

const UserRouter = express.Router();

UserRouter.post(  "/register", registerUser);

UserRouter.post("/login",loginUser);

UserRouter.get("/profile",auth,getProfile);

UserRouter.get("/all",auth,getAllUsers);

UserRouter.put("/profile",auth,
  updateProfile
);

UserRouter.put(
  "/change-password",
  auth,
  changePassword
);

export default UserRouter;