import { NextFunction, Request, Response } from "express";
import fs from "fs";
import multer, { FileFilterCallback, MulterError, StorageEngine } from "multer";
import path from "path";
import CustomError from "../helpers/CustomError";

const storage: StorageEngine = multer.diskStorage({
  destination: (_req, _file, cb) => {
    const dir = path.join(process.cwd(), "public", "temp");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (_req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext).replace(/\s+/g, "_");
    cb(null, `${name}_${timestamp}${ext}`);
  },
});

const imageFileFilter = (
  _req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback,
) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
  if (!allowedTypes.includes(file.mimetype)) {
    return cb(
      new CustomError(400, "Invalid file type", [
        { field: "image", message: "Only JPEG, PNG, JPG, WEBP are allowed" },
      ]),
    );
  }
  cb(null, true);
};

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: imageFileFilter,
});

export const uploadSingle =
  (fieldName: string) => (req: Request, res: Response, next: NextFunction) => {
    const singleUpload = upload.single(fieldName);

    singleUpload(req, res, (err) => {
      if (err) {
        if (err instanceof MulterError && err.code === "LIMIT_FILE_SIZE") {
          return next(
            new CustomError(400, "File too large. Maximum size is 5MB", [
              {
                field: fieldName,
                message: "File too large. Maximum size is 5MB",
              },
            ]),
          );
        }

        if (err instanceof CustomError) return next(err);
        return next(new CustomError(400, err.message));
      }
      next();
    });
  };
