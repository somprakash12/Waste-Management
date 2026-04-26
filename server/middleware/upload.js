// ============================================================
//  server/middleware/upload.js  –  Multer file upload config
// ============================================================

const multer = require('multer');
const path   = require('path');
const fs     = require('fs');

// Make sure the uploads folder exists
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure where and how to store uploaded files
const storage = multer.diskStorage({

  // Save files in the /uploads folder
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  // Give file a unique name using timestamp + original extension
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

// Only allow image files (jpg, jpeg, png, gif, webp)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const isValid = allowedTypes.test(path.extname(file.originalname).toLowerCase())
                && allowedTypes.test(file.mimetype);

  if (isValid) {
    cb(null, true);   // Accept file
  } else {
    cb(new Error('Only image files are allowed!'), false); // Reject file
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // Limit: 5 MB per file
});

module.exports = upload;
