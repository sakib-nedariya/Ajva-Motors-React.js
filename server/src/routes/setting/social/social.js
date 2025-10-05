const express = require("express");
const router = express.Router();
const social = require("../../../controllers/setting/social/social");

router.get("/getSocial", social.getSocial);
router.get("/getSocialById/:id", social.getSocialById);
router.put("/updateSocial/:id", social.updateSocial);

module.exports = router;