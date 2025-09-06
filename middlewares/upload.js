// middlewares/upload.js

import multer from "multer";
import path from "path";

const destination = path.resolve("temp");

const storage = multer.diskStorage({
  destination,
  filename: (req, file, cb) => {
    const uniquePrefix = `${Date.now()}_${Math.round(Math.random() * 1e9)}`;
    const filename = `${uniquePrefix}_${file.originalname}`;
    cb(null, filename);
  },
});

const limits = 5 * 1024 * 1024;

const fileFilter = (req, file, cb) => {
  const filetypes = /jpeg|jpg|png|gif|svg/;
  const mimetype = filetypes.test(file.mimetype);
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error("File type not allowed"));
};

const upload = multer({
  storage,
  limits: { fileSize: limits },
  fileFilter,
});

export default upload;
