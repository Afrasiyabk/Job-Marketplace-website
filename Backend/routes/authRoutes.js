import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  adminLogin,
  getAllUsers,
} from "../controllers/authController.js";
import { protect } from '../middlewares/authMiddleware.js';

const userRouter = express.Router();

userRouter.post("/admin-login", adminLogin);

userRouter.post("/register", registerUser);

userRouter.post("/login", loginUser);

userRouter.get("/profile/:id", protect, getProfile);

userRouter.get("/admin/users", getAllUsers);


export default userRouter;
