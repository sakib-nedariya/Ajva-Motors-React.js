const express = require("express");

const router = express.Router();

const categoryGalleryRoutes = require("../gallery/categoryGallery/categoryGalleryRoutes");
const galleryImage = require("../gallery/galleryImage.js/galleryImageRoutes");

router.use(categoryGalleryRoutes);
router.use(galleryImage);

module.exports = router;
