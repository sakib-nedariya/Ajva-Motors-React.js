const multer = require("multer");
const path = require("path");
const config = require('../config/config');


const storageConfig = (folderName) => multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(config.ABSOLUTE_UPLOAD_PATH, folderName));
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + file.originalname);
    },
});

const brandFolder = multer({ storage: storageConfig("brand") });
const productFolder = multer({ storage: storageConfig("product") });
const categoryFolder = multer({ storage: storageConfig("category") });
const settingFolder = multer({ storage: storageConfig("setting") });
const blogCategoryFolder = multer({ storage: storageConfig("blogCategory") });
const blogFolder = multer({ storage: storageConfig("blog") });
const galleryFolder = multer({ storage: storageConfig("gallery") });
const testimonialFolder = multer({ storage: storageConfig("testimonial") });

module.exports = {
    brandFolder,
    productFolder,
    settingFolder,
    categoryFolder,
    blogCategoryFolder,
    blogFolder,
    galleryFolder,
    testimonialFolder
};




