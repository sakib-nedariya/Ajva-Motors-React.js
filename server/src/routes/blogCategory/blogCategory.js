const express = require("express");
const router = express.Router();
const blogCategory = require("../../controllers/blogCategory/blogCategory");
const { blogCategoryFolder } = require("../../middleware/fileHandler")


router.get("/getALLBlogCategory", blogCategory.getALLBlogCategory);
router.post("/addBlogCategory", blogCategoryFolder.fields([
    { name: "cat_image", maxCount: 1 },
    { name: "cat_icon", maxCount: 1 },
]), blogCategory.addBlogCategory);
router.delete("/deleteBlogCategory/:id", blogCategory.deleteBlogCategory);
router.get("/getBlogCategoryById/:id", blogCategory.getBlogCategoryById);
router.put("/UpdateBlogCategory/:id", blogCategoryFolder.fields([
    { name: "cat_image", maxCount: 1 },
    { name: "cat_icon", maxCount: 1 },
]), blogCategory.UpdateBlogCategory);
router.put("/toggleBlogCategoryStatus/:id", blogCategory.updateStatus);


module.exports = router;    