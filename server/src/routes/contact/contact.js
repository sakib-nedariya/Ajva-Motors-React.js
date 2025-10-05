const express = require("express");
const router = express.Router();
const contact = require("../../controllers/contact/contact");


router.get("/getContact", contact.getContact);
router.post("/addContact", contact.addContact);
router.delete("/deleteContact/:id", contact.deleteContact);
router.put("/updateContactStatus/:id", contact.updateContactStatus);

module.exports = router;