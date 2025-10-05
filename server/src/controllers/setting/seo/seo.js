const db = require("../../../connection/db");

const getSeoPages = (req, res) => {
    const query = "SELECT * FROM pages";
    db.query(query, (err, results) => {
        if (err) {
            console.error("Error fetching pages:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results);
    });
};

const addSeoPages = (req, res) => {
    const { title } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({ error: "Title is required" });
    }

    const insertPageQuery =` INSERT INTO pages (title) VALUES (?)`;
    db.query(insertPageQuery, [title], (err, results) => {
        if (err) {
            console.error("Error adding page:", err);
            return res.status(500).json({ error: "Database error" });
        }

        const pageId = results.insertId;

        // Initialize page_keyword as an empty JSON array
        const insertSeoQuery = `INSERT INTO pages_seo (page_id, page_title, page_keyword, page_desc, page_canonical) VALUES (?, '', '[]', '', '')`;
        db.query(insertSeoQuery, [pageId], (err, seoResults) => {
            if (err) {
                console.error("Error adding SEO page:", err);
                return res.status(500).json({ error: "Database error" });
            }

            res.status(201).json({
                message: "Page added successfully",
                pageId: pageId,
                seoId: seoResults.insertId
            });
        });
    });
};

const getSeoData = (req, res) => {
    const { page_id } = req.query;

    if (!page_id) {
        return res.status(400).json({ error: "page_id is required" });
    }

    const query = "SELECT * FROM pages_seo WHERE page_id = ?";
    db.query(query, [page_id], (err, results) => {
        if (err) {
            console.error("Error fetching SEO data:", err);
            return res.status(500).json({ error: "Database error" });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: "SEO data not found" });
        }
        // Parse page_keyword if stored as JSON
        results[0].page_keyword = JSON.parse(results[0].page_keyword || '[]');
        res.status(200).json(results[0]);
    });
};

const updateSeoData = (req, res) => {
    const { id, page_title, page_keyword, page_desc, page_canonical } = req.body;

    if (!id) {
        return res.status(400).json({ error: "id is required" });
    }

    // Convert page_keyword array to JSON string
    const pageKeywordString = JSON.stringify(page_keyword || []);

    const query = `UPDATE pages_seo SET page_title = ?, page_keyword = ?, page_desc = ?, page_canonical = ? WHERE id = ?`;
    const values = [page_title, pageKeywordString, page_desc, page_canonical, id];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error("Error updating SEO data:", err);
            return res.status(500).json({ error: "Database error", details: err.sqlMessage });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: "SEO data not found" });
        }
        res.status(200).json({ message: "SEO data updated successfully" });
    });
};

module.exports = {
    addSeoPages,
    getSeoPages,
    getSeoData,
    updateSeoData
};
