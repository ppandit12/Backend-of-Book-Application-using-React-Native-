import {Router} from 'express';
import { createUser, loginUser, profile} from '../controller/user.controller.js';
import { verifyUser } from '../middleware/middleware.js';

const userRouter = Router();

userRouter.post("/create", createUser); //http://localhost:3000/api/users/create
userRouter.post("/login", loginUser);
userRouter.get("/profile", verifyUser, profile);


export default userRouter;
