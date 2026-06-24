const crypto = require("crypto");
const path = require("path");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");
const folders = require("../utils/cloudinaryFolders");

// Helper to sanitize filename and generate unique public ID
const generatePublicId = (file) => {
  const timestamp = Math.floor(Date.now() / 1000);
  const randomString = crypto.randomBytes(3).toString("hex"); // 6 chars (e.g. ab12cd)
  const baseName = path.parse(file.originalname).name;
  const sanitized = baseName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50) || "asset";

  return `${timestamp}-${randomString}-${sanitized}`;
};

// Factory function to create custom Cloudinary storage & multer instances per folder
const createUploadMiddleware = (folderName) => {
  const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
      const publicId = generatePublicId(file);
      return {
        folder: folderName,
        resource_type: "image",
        public_id: publicId,
        overwrite: false,
        secure: true
      };
    }
  });

  return multer({
    storage: storage,
    limits: {
      fileSize: 10 * 1024 * 1024 // Max 10MB file size
    },
    fileFilter: (req, file, cb) => {
      const allowedMimes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
      if (!allowedMimes.includes(file.mimetype)) {
        return cb(
          new Error("Unsupported file format. Only JPG, JPEG, PNG, and WEBP images are allowed."),
          false
        );
      }
      cb(null, true);
    }
  });
};

// Specific Reusable Multer Instances
const uploadProfile = createUploadMiddleware(folders.PROFILE);
const uploadWish = createUploadMiddleware(folders.WISHES);
const uploadGenerated = createUploadMiddleware(folders.GENERATED);
const uploadTemplate = createUploadMiddleware(folders.TEMPLATES);
const uploadBanner = createUploadMiddleware(folders.BANNERS);

// Standard response formatting helper
const formatUploadResponse = (file) => {
  if (!file) return null;
  return {
    success: true,
    public_id: file.filename || "",
    url: file.path ? file.path.replace("https://", "http://") : "",
    secure_url: file.path || "",
    folder: file.cloudinary?.folder || (file.filename ? file.filename.substring(0, file.filename.lastIndexOf("/")) : "")
  };
};

module.exports = {
  uploadProfile,
  uploadWish,
  uploadGenerated,
  uploadTemplate,
  uploadBanner,
  formatUploadResponse
};
