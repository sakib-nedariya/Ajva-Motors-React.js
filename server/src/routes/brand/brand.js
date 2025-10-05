const express = require("express");
const router = express.Router();
const brand = require("../../controllers/brand/brand");
const { brandFolder } = require("../../middleware/fileHandler")


router.get("/getBrand", brand.getALLBrand);
router.post("/addBrand", brandFolder.single("b_image"), brand.addBrand);
router.delete("/deleteBrand/:id", brand.deleteBrand);
router.get("/getBrandById/:id", brand.getBrandById);
router.put("/updateBrand/:id", brandFolder.single("b_image"), brand.updateBrand);
router.put("/toggleBrandStatus/:id", brand.updateStatus);


module.exports = router;    