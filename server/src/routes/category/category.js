const express = require("express");
const router = express.Router();
const category = require("../../controllers/category/category");
const { categoryFolder } = require("../../middleware/fileHandler");

router.get("/getAllCategories", category.getALLCategories);
router.post("/addCategory", categoryFolder.single("c_image"), category.addCategory);
router.put(
    "/updateCategory/:id",
    categoryFolder.single("c_image"),
    category.updateCategory
);
router.delete("/deleteCategory/:id", category.deleteCategory);
router.get("/getCategoryById/:id", category.getCategoryById);
router.get("/getCategoryByName/:c_name", category.getCategoryByName);
router.get("/getCategoryBySubCategory/:id", category.getCategoryBySubCategory);
router.get("/getBrandsBySubCategory/:id", category.getBrandsBySubCategory);
router.get("/getSubCategoryAndBrandByZero/:id", category.getSubCategoryAndBrandByZero);
router.get("/getSubCategoriesByCategory", category.getSubCategoriesByCategory);



router.put("/toggleCategoryStatus/:id", category.updateStatus);

module.exports = router;