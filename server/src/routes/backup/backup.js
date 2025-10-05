const express = require("express");
const router = express.Router();

const backup = require("../../controllers/backup/backup");

router.get("/backup", backup.Backup)
router.get("/backup/uploads", backup.BackupUploads)

module.exports = router