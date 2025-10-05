const express = require("express");
const router = express.Router();
const general = require("../../../controllers/setting/general/general");
const { settingFolder } = require("../../../middleware/fileHandler");

router.get("/getGeneral", general.getGeneral);
router.get("/getGeneralById/:id", general.getGeneralById);
router.put(
    "/updateGeneral/:id",
    settingFolder.fields([
        { name: "favicon", maxCount: 1 },
        { name: "logo", maxCount: 1 },
    ]),
    general.updateGeneral
);


module.exports = router;