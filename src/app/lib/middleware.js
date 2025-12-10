import { upload } from "@/app/lib/multer";

export const uploadMiddleware = (req, res) =>
  new Promise((resolve, reject) => {
    upload.single("image")(req, res, (result) => {
      if (result instanceof Error) reject(result);
      resolve(result);
    });
  });
