const express = require("express");
const router = express.Router();
const testimonial = require("../../controllers/testimonial/testimonial");
const { testimonialFolder } = require("../../middleware/fileHandler")


router.get("/getTestimonial", testimonial.getTestimonial);
router.post("/addTestimonial", testimonialFolder.fields([{ name: "testimonial_image", maxCount: 1 }]), testimonial.addTestimonial);
router.delete("/deleteTestimonial/:id", testimonial.deleteTestimonial);
router.get("/getTestimonialById/:id", testimonial.getTestimonialById);
router.put("/updateTestimonial/:id", testimonialFolder.fields([{ name: "testimonial_image", maxCount: 1 }]), testimonial.updateTestimonial);
router.put("/toggleTestimonialStatus/:id", testimonial.updateStatus);


module.exports = router;