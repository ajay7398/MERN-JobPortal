import express from "express";
import { register, login, getMe, logout } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs"
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, getMe);

router.post('/upload-image', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' });
    }

    // Determine resource_type based on file type
    const isDocument = ['text/plain', 'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ].includes(req.file.mimetype);

    if (!req.file?.path) {
      return res.status(400).json({ message: "File path missing" });
    }
    const result = await cloudinary.uploader.upload(req.file?.path, {
      resource_type: isDocument ? 'raw' : 'auto',
      folder: 'mern-uploads' // Custom folder for easier management
    });

    fs.unlink(req.file.path, (err) => {
      if (err) console.warn("Could not delete temp file:", err);
    });

    res.json({
      imageUrl: result.secure_url,
      publicId: result.public_id,
      size: result.bytes,
      format: result.format || req.file.mimetype,
    });
  } catch (error) {
    console.log("file uploading error: ", error)
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});


export default router;
