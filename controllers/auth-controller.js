import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { ctrlWrapper } from "../decorators/index.js";
import {
  HttpError,
  generateTokens,
  setRefreshToken,
  removeRefreshToken,
} from "../helpers/index.js";

const signup = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user) {
    throw HttpError(409, `Email ${email} already in use`);
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({ ...req.body, password: hashPassword });

  const { accessToken, refreshToken } = generateTokens(newUser._id);

  setRefreshToken(res, refreshToken);

  res.status(201).json({
    accessToken,
    user: {
      name: newUser.name,
      email: newUser.email,
    },
  });
};

const signin = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    throw HttpError(401, "Invalid credentials");
  }

  const passwordCompare = await bcrypt.compare(password, user.password);
  if (!passwordCompare) {
    throw HttpError(401, "Invalid credentials");
  }

  const { accessToken, refreshToken } = generateTokens(user._id);

  setRefreshToken(res, refreshToken);

  res.json({
    accessToken,
    user: {
      name: user.name,
      email: user.email,
    },
  });
};

const refresh = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    throw HttpError(401, "Unauthorized");
  }

  const { JWT_REFRESH_SECRET } = process.env;

  try {
    const { id } = jwt.verify(refreshToken, JWT_REFRESH_SECRET);

    const user = await User.findById(id);

    if (!user) {
      removeRefreshToken(res);

      throw HttpError(404, "User not found");
    }

    const { accessToken } = generateTokens(id);

    res.json({ accessToken: accessToken });
  } catch (error) {
    console.error(`Refresh token error: ${error.name} - ${error.message}`);

    removeRefreshToken(res);

    if (error.name === "TokenExpiredError") {
      throw HttpError(403, "Refresh token expired");
    }

    throw HttpError(403, "Invalid refresh token");
  }
};

const signout = async (req, res) => {
  removeRefreshToken(res);

  res.json({ message: "Logged out successfully" });
};

export default {
  signup: ctrlWrapper(signup),
  signin: ctrlWrapper(signin),
  refresh: ctrlWrapper(refresh),
  signout: ctrlWrapper(signout),
};
