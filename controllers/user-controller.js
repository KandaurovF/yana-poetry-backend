import bcrypt from "bcryptjs";
import { ctrlWrapper } from "../decorators";
import { HttpError } from "../helpers";
import User from "../models/User.js";

const resetPassword = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    throw HttpError(404, "User not found");
  }

    const hashPassword = await bcrypt.hash(password, 10);
    
    const newPassword = await User.findOneAndUpdate({ email }, { password: hashPassword });

    res.json(newPassword);
};

export default {
    resetPassword: ctrlWrapper(resetPassword),
}