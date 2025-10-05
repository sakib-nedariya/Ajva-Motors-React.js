const fs = require("fs");
const path = require("path");
const db = require("../../connection/db");

const getALLBlogCategory = (req, res) => {
    const query = "SELECT * FROM blog_category";
    db.query(query, (err, results) => {
        if (err) {
            console.error("Error fetching blog:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results);
    });
};

const getBlogCategoryById = (req, res) => {
    const id = req.params.id;

    const query = "SELECT * FROM blog_category WHERE id = ?";

    db.query(query, [id], (err, results) => {
        if (err) {
            console.error("Error fetching blog by ID:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results[0]);
    });
};

const addBlogCategory = (req, res) => {
    const {
        cat_title,
        cat_desc,
        meta_tag,
        meta_desc,
        meta_keyword,
        canonical_url
    } = req.body;

    const cat_image = req.files && req.files.cat_image ? req.files.cat_image[0].filename : req.body.cat_image || null
    const cat_icon = req.files && req.files.cat_icon ? req.files.cat_icon[0].filename : req.body.cat_icon || null


    const query = `INSERT INTO blog_category (cat_title, cat_desc, meta_tag, cat_image,cat_icon, meta_desc,meta_keyword,canonical_url) VALUES (?, ?, ?, ?, ?, ?,?,?)`;

    const values = [
        cat_title,
        cat_desc,
        meta_tag,
        cat_image,
        cat_icon,
        meta_desc,
        meta_keyword,
        canonical_url
    ];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error("Error adding blog:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(201).json({ message: "blog added successfully" });
    });
};

const deleteBlogCategory = (req, res) => {
    const id = req.params.id;

    // Step 1: Try to delete the DB record first
    const getImagesQuery = "SELECT cat_icon, cat_image FROM blog_category WHERE id = ?";
    const deleteQuery = "DELETE FROM blog_category WHERE id = ?";

    // Step 1a: Check if images exist
    db.query(getImagesQuery, [id], (err, results) => {
        if (err) {
            console.error("Error fetching category images:", err);
            return res.status(500).json({ error: "Failed to fetch category images" });
        }

        const { cat_icon, cat_image } = results[0];

        // Step 2: Try deleting the record (only then delete files)
        db.query(deleteQuery, [id], (err, result) => {
            if (err) {
                if (err.code === "ER_ROW_IS_REFERENCED_2") {
                    return res.status(409).json({ message: "Cannot delete category because it is used in Blog." });
                }
                console.error("Error deleting category:", err);
                return res.status(500).json({ error: "Failed to delete category" });
            }

            // Step 3: Only if DB deletion succeeds, delete files
            const iconPath = cat_icon ? path.join(__dirname, "../../../../client/public/upload/blogCategory", cat_icon) : null;
            const imagePath = cat_image ? path.join(__dirname, "../../../../client/public/upload/blogCategory", cat_image) : null;

            if (iconPath && fs.existsSync(iconPath)) {
                fs.unlink(iconPath, (err) => {
                    if (err) console.warn("Failed to delete cat_icon:", err.message);
                });
            }

            if (imagePath && fs.existsSync(imagePath)) {
                fs.unlink(imagePath, (err) => {
                    if (err) console.warn("Failed to delete cat_image:", err.message);
                });
            }

            res.status(200).json({ message: "Blog Category deleted successfully" });
        });
    });
};




const UpdateBlogCategory = (req, res) => {
    const id = req.params.id;

    const {
        cat_title,
        cat_desc,
        meta_tag,
        meta_desc,
        meta_keyword,
        canonical_url
    } = req.body;

    const new_cat_image = req.files?.cat_image?.[0]?.filename || null;
    const new_cat_icon = req.files?.cat_icon?.[0]?.filename || null;

    // Step 1: Fetch old images from DB
    const getOldQuery = "SELECT cat_image, cat_icon FROM blog_category WHERE id = ?";
    db.query(getOldQuery, [id], (err, results) => {
        if (err) {
            console.error("Error fetching old images:", err);
            return res.status(500).json({ error: "Failed to fetch old images" });
        }

        const old_cat_image = results[0]?.cat_image;
        const old_cat_icon = results[0]?.cat_icon;

        const imageDir = path.join(__dirname, "../../../../client/public/upload/blogCategory");

        // Step 2: Delete old images if new ones uploaded
        if (new_cat_image && old_cat_image) {
            const oldImagePath = path.join(imageDir, old_cat_image);
            fs.unlink(oldImagePath, (err) => {
                if (err && err.code !== "ENOENT") {
                    console.warn("Failed to delete old cat_image:", err.message);
                } else {
                    console.log("Old cat_image deleted or not found.");
                }
            });
        }

        if (new_cat_icon && old_cat_icon) {
            const oldIconPath = path.join(imageDir, old_cat_icon);
            fs.unlink(oldIconPath, (err) => {
                if (err && err.code !== "ENOENT") {
                    console.warn("Failed to delete old cat_icon:", err.message);
                } else {
                    console.log("Old cat_icon deleted or not found.");
                }
            });
        }

        // Step 3: Use new image/icon if uploaded, otherwise keep old
        const final_cat_image = new_cat_image || old_cat_image;
        const final_cat_icon = new_cat_icon || old_cat_icon;

        const query = `
            UPDATE blog_category SET
                cat_title = ?,
                cat_desc = ?,
                meta_tag = ?,
                cat_image = ?,
                cat_icon = ?,
                meta_desc = ?,
                meta_keyword = ?,
                canonical_url = ?
            WHERE id = ?`;

        const values = [
            cat_title,
            cat_desc,
            meta_tag,
            final_cat_image,
            final_cat_icon,
            meta_desc,
            meta_keyword,
            canonical_url,
            id
        ];

        db.query(query, values, (err, results) => {
            if (err) {
                console.error("Error updating blog category:", err);
                return res.status(500).json({ error: "Database error" });
            }
            res.status(200).json({ message: "Blog Category updated successfully" });
        });
    });
};


const updateStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const query = "UPDATE blog_category SET status = ? WHERE id = ?";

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
    getALLBlogCategory, addBlogCategory, deleteBlogCategory, UpdateBlogCategory, getBlogCategoryById, updateStatus
}