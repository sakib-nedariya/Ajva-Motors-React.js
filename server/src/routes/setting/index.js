const express = require("express");

const router = express.Router();


const generalRoutes = require('../setting/general/general');
const socialRoutes = require('../setting/social/social');
const seoRoutes = require('../setting/seo/seo');

router.use(generalRoutes);
router.use(socialRoutes);
router.use(seoRoutes);

module.exports = router;