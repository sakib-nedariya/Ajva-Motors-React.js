const express = require("express");
const router = express.Router();
const GalleryImage = require("../../../controllers/gallary/galleryImage/galleryImage");
const { galleryFolder } = require("../../../middleware/fileHandler");

router.get("/getGalleryImage", GalleryImage.getGalleryImage);
router.post("/addGalleryImage", galleryFolder.fields([{ name: "gallery_image", maxCount: 10 }]), GalleryImage.addGalleryImage);
router.get("/getAllGalleryImageById/:id", GalleryImage.getAllGalleryImageById);
router.put("/updateAllGalleryImage/:id", galleryFolder.fields([{ name: "gallery_image", maxCount: 10 }]), GalleryImage.updateAllGalleryImage);
router.delete("/deleteAllGalleryImage/:id", GalleryImage.deleteAllGalleryImage);






router.get("/getGalleryImageById/:id", GalleryImage.getGalleryImageById)
router.delete("/deleteGalleryImage/:id", GalleryImage.deleteGalleryImage)
router.put("/updateGalleryImage/:id", galleryFolder.fields([{ name: "gallery_image", maxCount: 10 }]), GalleryImage.updateGalleryImage);
module.exports = router;
