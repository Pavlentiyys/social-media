const multer = require("multer");

module.exports.uploadFilesPost = multer({ 
    storage: multer.diskStorage({
    destination: (req, file, cb) => {
            cb(null, "uploads/images");
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
    })
}).fields([{name: "image", maxCount: 1}]);

module.exports.uploadAvatar = multer({ 
    storage: multer.diskStorage({
    destination: (req, file, cb) => {
            cb(null, "uploads/images");
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
    })
}).single("image");
