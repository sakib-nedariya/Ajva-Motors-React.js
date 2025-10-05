const db = require("../../connection/db");
const fs = require('fs');
const path = require('path');

const getTestimonial = (req, res) => {
    const query = "SELECT * FROM testimonial";
    db.query(query, (err, results) => {
        if (err) {
            console.error("Error fetching products:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results);
    });
};

const getTestimonialById = (req, res) => {
    const id = req.params.id;

    const query = "SELECT * FROM testimonial WHERE id = ?";

    db.query(query, [id], (err, results) => {
        if (err) {
            console.error("Error fetching brand by ID:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results[0]);
    });
};

const addTestimonial = (req, res) => {
    const {
        testimonial_title,
        testimonial_desc,
        product_id
    } = req.body;

    const testimonial_image = req.files && req.files.testimonial_image ? req.files.testimonial_image[0].filename : req.body.testimonial_image || null

    const query = `INSERT INTO testimonial (
        testimonial_title,
        testimonial_image,
        testimonial_desc,
        product_id
    ) VALUES (?, ?, ?, ?)`;

    const values = [
        testimonial_title,
        testimonial_image,
        testimonial_desc,
        product_id
    ];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error("Error adding product:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(201).json({ message: "Blog added successfully" });
    });
};


const deleteTestimonial = (req, res) => {
    const id = req.params.id;

    // Step 1: Get existing image filename
    const getQuery = "SELECT testimonial_image FROM testimonial WHERE id = ?";
    db.query(getQuery, [id], (err, results) => {
        if (err) {
            console.error("Error fetching testimonial image:", err);
            return res.status(500).json({ error: "Failed to fetch testimonial image" });
        }

        const imageName = results[0]?.testimonial_image;

        // Step 2: Delete image file if it exists
        if (imageName) {
            const imagePath = path.join(__dirname, "../../../../client/public/upload/testimonial", imageName);
            fs.unlink(imagePath, (err) => {
                if (err && err.code !== "ENOENT") {
                    console.warn("Failed to delete image:", err.message);
                } else {
                    console.log("Image deleted or not found.");
                }
            });
        }

        // Step 3: Delete testimonial from DB
        const deleteQuery = "DELETE FROM testimonial WHERE id = ?";
        db.query(deleteQuery, [id], (err, result) => {
            if (err) {
                console.error("Error deleting testimonial:", err);
                return res.status(500).json({ error: "Failed to delete testimonial" });
            }

            res.status(200).json({ message: "Testimonial deleted successfully" });
        });
    });
};



const updateTestimonial = (req, res) => {
    const id = req.params.id;
    const {
        testimonial_title,
        testimonial_desc,
        product_id,
    } = req.body;

    const newImage = req.files?.testimonial_image?.[0]?.filename || null;



    // Step 1: Get existing image from DB
    const getQuery = "SELECT testimonial_image FROM testimonial WHERE id = ?";
    db.query(getQuery, [id], (err, results) => {
        if (err) {
            console.error("Error fetching old image:", err);
            return res.status(500).json({ error: "Failed to fetch old image" });
        }

        const oldImage = results[0]?.testimonial_image;
        // Step 2: Delete old image if new one is uploaded
        if (newImage && oldImage) {
            const oldImagePath = path.join(__dirname, "../../../../client/public/upload/testimonial", oldImage);
            fs.unlink(oldImagePath, (err) => {
                if (err && err.code !== "ENOENT") {
                    console.warn("Failed to delete old image:", err.message);
                }
            });
        }

        // Step 3: Final image to store (new or old)
        const finalImage = newImage || oldImage;
        const updateQuery = `
            UPDATE testimonial SET 
                testimonial_title = ?, 
                testimonial_image = ?, 
                testimonial_desc = ?, 
                product_id = ?
            WHERE id = ?
        `;

        const values = [
            testimonial_title,
            finalImage,
            testimonial_desc,
            product_id,
            id,
        ];

        db.query(updateQuery, values, (err, result) => {
            if (err) {
                console.error("Error updating testimonial:", err);
                return res.status(500).json({ error: "Failed to update testimonial" });
            }

            return res.status(200).json({ message: "Testimonial updated successfully" });
        });
    });
};

const updateStatus = (req, res) => {

    const { id } = req.params;
    const { status } = req.body;

    const query = "UPDATE testimonial SET status = ? WHERE id = ?";

    db.query(query, [status, id], (err, result) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({
                message: "Error updating status",
                error: err.message
            });
        }
        return res.json({
            success: true,
            message: "Status updated!"
        });
    });
};


module.exports = {
    getTestimonial,
    addTestimonial,
    getTestimonialById,
    deleteTestimonial,
    updateTestimonial,
    updateStatus
}
