const express = require("express");
const router = express.Router();
const seo = require("../../../controllers/setting/seo/seo");

router.get("/getSeoPages", seo.getSeoPages);
router.post("/addSeoPages", seo.addSeoPages);
router.get("/getSeoData", seo.getSeoData);
router.post("/updateSeoData", seo.updateSeoData);

module.exports = router;