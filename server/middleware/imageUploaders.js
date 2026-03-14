import multer from "multer";
import { cloudinaryStorage } from "../lib/Cloudinary-Storage.js";

export const userImgUploader = multer({
  storage: cloudinaryStorage({
    folder: "user-avatar",
    resource_type: "image",
  }),
  limits: { fileSize: 1024 * 1024 * 5 },
});

export const postImgUploader = multer({
  storage: cloudinaryStorage({
    resource_type: "image",
    folder: "post-image",
    tags: ["cover_img", "thumbnail"],
  }),
  limits: { fileSize: 1024 * 1024 * 5 },
});
