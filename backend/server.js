const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();

// Allow frontend to call this backend
app.use(cors());
app.use(express.json());

// Serve uploaded files publicly at /uploads/filename
app.use('/uploads', express.static('uploads'));

// Create uploads folder if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// --- Multer config ---
// diskStorage = save file directly to disk
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // folder to save files
  },
  filename: (req, file, cb) => {
    // rename: timestamp + original name  →  e.g. 1710000000000-photo.jpg
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

// File filter: only allow images and videos
const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);  // accept
  } else {
    cb(new Error('Only images and videos are allowed'), false); // reject
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10 MB max
});

// --- Routes ---

// POST /upload  →  receive single file + name field
app.post('/upload', upload.single('photo'), (req, res) => {
  // req.file  = file info (from FormData 'photo' field)
  // req.body  = other fields (from FormData 'username' field)

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  console.log('File received:', req.file);
  console.log('Username:', req.body.username);

  res.json({
    success: true,
    message: 'File uploaded successfully',
    file: {
      name: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      type: req.file.mimetype,
      url: `http://localhost:3000/uploads/${req.file.filename}`
    },
    username: req.body.username
  });
});

// GET /files  →  list all uploaded files
app.get('/files', (req, res) => {
  const files = fs.readdirSync('uploads').map(name => ({
    name,
    url: `http://localhost:3000/uploads/${name}`
  }));
  res.json({ files });
});

// Error handler (multer errors come here)
app.use((err, req, res, next) => {
  res.status(400).json({ success: false, message: err.message });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
