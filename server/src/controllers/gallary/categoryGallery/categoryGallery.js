const db = require("../../../connection/db");

// GET all categories
const getGalleryCategory = (req, res) => {
  const query = "SELECT * FROM gallery_category";
  db.query(query, (err, result) => {
    if (err) {
      console.error("Error fetching gallery_category:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(result);
  });
};

// ADD new category
const addGalleryCategory = (req, res) => {
  const { cat_title } = req.body;
  if (!cat_title) {
    return res.status(400).json({ error: "cat_title is required" });
  }

  const query = "INSERT INTO gallery_category (cat_title) VALUES (?)";
  db.query(query, [cat_title], (err, result) => {
    if (err) {
      console.error("Error adding cat_title:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(201).json({ message: "Category added", id: result.insertId });
  });
};

// UPDATE category by ID
const updateGalleryCategory = (req, res) => {
  const { id } = req.params;
  const { cat_title } = req.body;

  if (!cat_title) {
    return res.status(400).json({ error: "cat_title is required" });
  }

  const query = "UPDATE gallery_category SET cat_title = ? WHERE id = ?";
  db.query(query, [cat_title, id], (err, result) => {
    if (err) {
      console.error("Error updating category:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json({ message: "Category updated" });
  });
};

// DELETE category by ID
const deleteGalleryCategory = (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM gallery_category WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("Error deleting category:", err);
      return res.status(500).json({ message: "Cannot delete gallery category because it is used in gallery" });
    }
    res.status(200).json({ message: "Category deleted" });
  });
};

// GET category by ID
const getGalleyCategoryById = (req, res) => {
  const { id } = req.params;
  const query = "SELECT * FROM gallery_category WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    if (result.length === 0) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.status(200).json(result[0]);
  });
};



module.exports = {
  getGalleryCategory,
  addGalleryCategory,
  updateGalleryCategory,
  deleteGalleryCategory,
  getGalleyCategoryById
};
