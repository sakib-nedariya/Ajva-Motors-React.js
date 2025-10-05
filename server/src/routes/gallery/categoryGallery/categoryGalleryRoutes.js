const express = require("express");
const router = express.Router();
const CategoryGallery = require("../../../controllers/gallary/categoryGallery/categoryGallery");

router.get("/getGalleryCategory", CategoryGallery.getGalleryCategory);
router.post("/addGalleryCategory", CategoryGallery.addGalleryCategory);
router.put("/updateGalleryCategory/:id", CategoryGallery.updateGalleryCategory);
router.delete("/deleteGalleryCategory/:id", CategoryGallery.deleteGalleryCategory);
router.get("/getGalleryCategory/:id", CategoryGallery.getGalleyCategoryById);

module.exports = router;
