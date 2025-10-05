const fs = require("fs");
const path = require("path");
const db = require("../../connection/db");

const addBrand = (req, res) => {
  const { b_name, b_sort, meta_tag, meta_keyword, meta_desc, canonical_url } = req.body;
  const b_image = req.file ? req.file.filename : null;

  // if (
  //   !b_name ||
  //   !b_image ||
  //   !meta_tag ||
  //   !meta_keyword ||
  //   !meta_desc ||
  //   !canonical_url
  // ) {
  //   return res.status(400).json({ error: "All fields are required" });
  // }

  const query = `
    INSERT INTO brand (b_name, b_sort, b_image, meta_tag, meta_keyword, meta_desc, canonical_url)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [
    b_name,
    b_sort,
    b_image,
    meta_tag,
    meta_keyword,
    meta_desc,
    canonical_url,
  ];

  db.query(query, values, (err, results) => {
    if (err) {
      console.error("Error adding brand:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res
      .status(201)
      .json({ message: "Brand added successfully" });
  });
};

const getALLBrand = (req, res) => {
  const query = `SELECT * FROM brand 
ORDER BY 
  CASE WHEN b_sort = 0 THEN 1 ELSE 0 END, 
  b_sort`;
  db.query(query, (err, results) => {

    if (err) {
      console.error("Error fetching brand:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results);
  });
};

const deleteBrand = (req, res) => {
  const id = req.params.id;

  // First, check if the brand ID exists in the category table
  const checkCategorySQL = "SELECT COUNT(*) as count FROM category WHERE brand_id = ?";
  db.query(checkCategorySQL, [id], (err, results) => {
    if (err) {
      console.error('Error checking brand in category:', err);
      return res.status(500).json({ error: 'Database error' });
    }

    // If brand ID is found in category, do not allow deletion
    if (results[0].count > 0) {
      return res.status(400).json({ message: 'Brand cannot be deleted because it is associated with categories' });
    }


    // If the brand ID is not found in category, proceed with deletion

    // First get the brand image filename to delete from filesystem
    db.query("SELECT b_image FROM brand WHERE id = ?", [id], (err, results) => {
      if (err) {
        console.error('Error fetching brand image:', err);
        return res.status(500).json({ error: 'Database error' });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Brand not found' });
      }

      const imageFilename = results[0].b_image;
      if (imageFilename) {
        const imagePath = path.join(__dirname, "../../../../client/public/upload/brand", imageFilename);

        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      }

      const sql = "DELETE FROM brand WHERE id = ?";
      db.query(sql, [id], (err, result) => {
        if (err) {
          console.error('Error deleting brand:', err);
          return res.status(500).json({ error: 'Failed to delete brand' });
        }
        res.status(200).json({ message: 'Brand deleted successfully' });
      });
    });
  });

};

const getBrandById = (req, res) => {
  const id = req.params.id;

  const query = "SELECT * FROM brand WHERE id = ?";

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching brand by ID:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results[0]);
  });
};

const updateBrand = (req, res) => {
  const id = req.params.id;
  const { b_name, b_sort, meta_tag, meta_keyword, meta_desc, canonical_url } = req.body;
  const b_image = req.file ? req.file.filename : null;

  // If new image uploaded, delete old image from filesystem
  if (b_image) {
    db.query("SELECT b_image FROM brand WHERE id = ?", [id], (err, results) => {
      if (err) {
        console.error("Error fetching old brand image:", err);
        return res.status(500).json({ error: "Database error" });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: "Brand not found" });
      }

      const oldImage = results[0].b_image;
      if (oldImage) {
        const oldImagePath = path.join(__dirname, "../../../../client/public/upload/brand", oldImage);

        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }

      // Now update with new image
      const query = `
        UPDATE brand
        SET 
          b_name = ?, 
          b_sort = ?, 
          b_image = ?, 
          meta_tag = ?, 
          meta_keyword = ?, 
          meta_desc = ?, 
          canonical_url = ?
        WHERE id = ?
      `;
      const values = [b_name, b_sort, b_image, meta_tag, meta_keyword, meta_desc, canonical_url, id];

      db.query(query, values, (err, results) => {
        if (err) {
          console.error("Error updating brand:", err);
          return res.status(500).json({ error: "Database error" });
        }
        if (results.affectedRows === 0) {
          return res.status(404).json({ error: "Brand not found" });
        }
        res.status(200).json({ message: "Brand updated successfully" });
      });
    });
  } else {
    // No new image, just update other fields
    const query = `
      UPDATE brand
      SET 
        b_name = ?, 
        b_sort = ?, 
        meta_tag = ?, 
        meta_keyword = ?, 
        meta_desc = ?, 
        canonical_url = ?
      WHERE id = ?
    `;
    const values = [b_name, b_sort, meta_tag, meta_keyword, meta_desc, canonical_url, id];

    db.query(query, values, (err, results) => {
      if (err) {
        console.error("Error updating brand:", err);
        return res.status(500).json({ error: "Database error" });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: "Brand not found" });
      }
      res.status(200).json({ message: "Brand updated successfully" });
    });
  }
};

const updateStatus = (req, res) => {

  const { id } = req.params;
  const { status } = req.body;

  const query = "UPDATE brand SET status = ? WHERE id = ?";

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
  getALLBrand,
  addBrand,
  deleteBrand,
  getBrandById,
  updateBrand,
  updateStatus
};
