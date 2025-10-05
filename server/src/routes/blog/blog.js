const express = require("express");
const router = express.Router();
const blog = require("../../controllers/blog/blog");
const { blogFolder } = require("../../middleware/fileHandler")


router.get("/getALLBlog", blog.getALLBlog);
router.post("/addBlog", blogFolder.fields([{ name: "blog_thumbnail", maxCount: 1 }]), blog.addBlog);
router.delete("/deleteBlog/:id", blog.deleteBlog);
router.get("/getBlogById/:id", blog.getBlogById);
router.put("/updateBlog/:id", blogFolder.fields([{ name: "blog_thumbnail", maxCount: 1 }]), blog.updateBlog);
router.put("/toggleBlogStatus/:id", blog.updateStatus);

module.exports = router;    