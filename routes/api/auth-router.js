import express from "express";
import authController from "../../controllers/auth-controller.js";
import { isEmptyBody } from "../../middlewares/index.js";
import { validateBody } from "../../decorators/index.js";
import { userSignInSchema, userSignUpSchema } from "../../models/User.js";

const userSignUpValidate = validateBody(userSignUpSchema);
const userSignInValidate = validateBody(userSignInSchema);

const authRouter = express.Router();

authRouter.post(
  "/signup",
  isEmptyBody,
  userSignUpValidate,
  authController.signup
);

authRouter.post(
  "/signin",
  isEmptyBody,
  userSignInValidate,
  authController.signin
);

authRouter.get("/refresh", authController.refresh);

authRouter.post("/signout", authController.signout);

export default authRouter;
