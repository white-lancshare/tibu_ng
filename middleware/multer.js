const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    const date = Date.now();
    const randNo = Math.floor(Math.random() * 1e8);
    const ext = file.originalname.split(".").pop();
    const filename = `IMG_${date}_${randNo}.${ext}`;
    cb(null, filename);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = file.originalname.split(".").pop();
  if (
    file.mimetype.startsWith("image/") &&
    ["jpeg", "png", "jpg"].includes(ext.toLowerCase())
  ) {
    cb(null, true);
  } else {
    cb(
      new Error(
        `Only Images with extensions "jpg", "png" are allowed`,
      ),
    );
  }
};

const limits = {
  fileSize: 1024 * 1024 * 5 /* 5MB */,
};

const upload = multer({
  storage,
  fileFilter,
  limits,
});

module.exports = upload;
