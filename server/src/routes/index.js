const express = require("express");
const router = express.Router();


const authenticateAPIKey = require("../middleware/authMiddleware");

const loginRoutes = require('../routes/login/login');
const brandRoutes = require('../routes/brand/brand');
const categoryRoutes = require('../routes/category/category');
const productRoutes = require('../routes/product/product');
const blogCategory = require("../routes/blogCategory/blogCategory")
const blog = require("../routes/blog/blog")
const testimonial = require("../routes/testimonial/testimonial")
const galleryRoutes = require('../routes/gallery/index');
const contactRoute = require('../routes/contact/contact');
const settingRoutes = require('../routes/setting/index')
const backup = require('../routes/backup/backup')



// skip API key check
router.use(backup);

// API key middleware
router.use(authenticateAPIKey)

// API key check
router.use(loginRoutes);
router.use(brandRoutes);
router.use(categoryRoutes);
router.use(productRoutes);
router.use(blogCategory)
router.use(blog)
router.use(testimonial)
router.use(galleryRoutes)
router.use(contactRoute);
router.use(settingRoutes);

module.exports = router;