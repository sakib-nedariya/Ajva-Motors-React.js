const fs = require("fs");
const path = require("path");
const db = require("../../connection/db");

const getALLBlog = (req, res) => {

    const query = `
    SELECT b.*,c.cat_title AS blog_cat_title
    FROM blog_master AS b
    JOIN blog_category AS c ON b.blog_cat_id = c.id
    `

    // const query = "SELECT * FROM blog_master";
    db.query(query, (err, results) => {
        if (err) {
            console.error("Error fetching brand:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results);
    });
};

const getBlogById = (req, res) => {
    const id = req.params.id;

    const query = "SELECT * FROM blog_master WHERE id = ?";

    db.query(query, [id], (err, results) => {
        if (err) {
            console.error("Error fetching brand by ID:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results[0]);
    });
};

const addBlog = (req, res) => {
    const {
        blog_title,
        blog_desc,
        meta_tag,
        meta_desc,
        meta_keyword,
        canonical_url,
        published_date,
        blog_cat_id
    } = req.body;

    const blog_thumbnail = req.files && req.files.blog_thumbnail ? req.files.blog_thumbnail[0].filename : req.body.blog_thumbnail || null

    const query = `INSERT INTO blog_master (
        blog_title,
        blog_thumbnail,
        blog_desc,
        meta_tag,
        meta_desc,
        meta_keyword,
        canonical_url,
        published_date,
        blog_cat_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const values = [
        blog_title,
        blog_thumbnail,
        blog_desc,
        meta_tag,
        meta_desc,
        meta_keyword,
        canonical_url,
        published_date,
        blog_cat_id
    ];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error("Error adding product:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(201).json({ message: "Blog added successfully" });
    });
};

const deleteBlog = (req, res) => {
    const id = req.params.id;

    // Step 1: Fetch image name from DB
    const getImageQuery = "SELECT blog_thumbnail FROM blog_master WHERE id = ?";
    db.query(getImageQuery, [id], (err, results) => {
        if (err) {
            console.error("Error fetching blog image:", err);
            return res.status(500).json({ error: "Failed to fetch blog image" });
        }

        const imageName = results[0].blog_thumbnail;


        // Step 2: Delete image from server first
        const imagePath = path.join(__dirname, "../../../../client/public/upload/blog", imageName);


        fs.unlink(imagePath, (err) => {
            if (err) {
                console.error("Error deleting image:", err.message);
                return res.status(500).json({ error: "Failed to delete blog image" });
            }

            // Step 3: Delete blog from DB only after image is deleted
            const deleteQuery = "DELETE FROM blog_master WHERE id = ?";
            db.query(deleteQuery, [id], (err, result) => {
                if (err) {
                    console.error("Error deleting blog:", err);
                    return res.status(500).json({ error: "Failed to delete blog from database" });
                }

                return res.status(200).json({ message: "Blog and image deleted successfully" });
            });
        });
    });
};


const updateBlog = (req, res) => {
    const id = req.params.id;

    const {
        blog_title,
        blog_desc,
        meta_tag,
        meta_desc,
        meta_keyword,
        canonical_url,
        updated_date,
        blog_cat_id
    } = req.body;

    const newThumbnail = req.files?.blog_thumbnail?.[0]?.filename || null;

    // Step 1: Get old thumbnail from DB
    const getQuery = "SELECT blog_thumbnail FROM blog_master WHERE id = ?";
    db.query(getQuery, [id], (err, results) => {
        if (err) {
            console.error("Error fetching old blog image:", err);
            return res.status(500).json({ error: "Failed to fetch blog image" });
        }

        const oldThumbnail = results[0]?.blog_thumbnail;
        const imageDir = path.join(__dirname, "../../../../client/public/upload/blog");

        // Step 2: Delete old thumbnail if new one is uploaded
        if (newThumbnail && oldThumbnail) {
            const oldImagePath = path.join(imageDir, oldThumbnail);
            fs.unlink(oldImagePath, (err) => {
                if (err && err.code !== "ENOENT") {
                    console.warn("Failed to delete old blog image:", err.message);
                } else {
                    console.log("Old blog image deleted or not found.");
                }
            });
        }

        // Step 3: Use new thumbnail if uploaded, else keep old one
        const finalThumbnail = newThumbnail || oldThumbnail;

        const updateQuery = `
            UPDATE blog_master SET
                blog_title = ?,
                blog_thumbnail = ?,
                blog_desc = ?,
                meta_tag = ?,
                meta_desc = ?,
                meta_keyword = ?,
                canonical_url = ?,
                updated_date = ?,
                blog_cat_id = ?
            WHERE id = ?`;

        const values = [
            blog_title,
            finalThumbnail,
            blog_desc,
            meta_tag,
            meta_desc,
            meta_keyword,
            canonical_url,
            updated_date,
            blog_cat_id,
            id
        ];

        db.query(updateQuery, values, (err, result) => {
            if (err) {
                console.error("Error updating blog:", err);
                return res.status(500).json({ error: "Failed to update blog" });
            }

            return res.status(200).json({ message: "Blog updated successfully" });
        });
    });
};


const updateStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const query = "UPDATE blog_master SET status = ? WHERE id = ?";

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
    getALLBlog,
    getBlogById,
    addBlog,
    deleteBlog,
    updateBlog,
    updateStatus
}