const db = require("../../connection/db");
const fs = require("fs");
const path = require("path");

const getALLCategories = (req, res) => {
  const query = `
SELECT 
  c.*, 
  c.id, 
  b.b_name AS brand_name , 
  c2.c_name AS sub_category_name
FROM category AS c
LEFT JOIN brand AS b ON c.brand_id = b.id
LEFT JOIN category AS c2 ON c.c_sub_category = c2.id
ORDER BY c.id ASC;
  `
  // const query = "SELECT * FROM category";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching brand:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results);
  });
};

const getSubCategoriesByCategory = (req, res) => {
  const query = "SELECT * FROM category WHERE c_sub_category > 0";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching brand:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results);
  });
};

const addCategory = (req, res) => {
  const {
    c_name,
    c_title,
    c_desc,
    c_sub_category,
    meta_tag,
    meta_keyword,
    meta_desc,
    canonical_url,
    brand_id,
  } = req.body;

  const c_image = req.file ? req.file.filename : null;

  const query = `
    INSERT INTO category (
      c_name,
      c_title,
      c_desc,
      c_image,
      c_sub_category,
      meta_tag,
      meta_keyword,
      meta_desc,
      canonical_url,
      brand_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?,?, ?)
  `;
  const values = [
    c_name,
    c_title,
    c_desc,
    c_image,
    c_sub_category || '', // Default to empty string if not provided
    meta_tag,
    meta_keyword,
    meta_desc,
    canonical_url,
    brand_id,
  ];

  db.query(query, values, (err, results) => {
    if (err) {
      console.error("Error adding category:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(201).json({
      message: "Category added successfully",
    });
  });
};


const updateCategory = (req, res) => {
  const { id } = req.params;
  const c_image = req.file ? req.file.filename : null;

  const {
    c_name,
    c_title,
    c_desc,
    c_sub_category = '',
    meta_tag,
    meta_keyword,
    meta_desc,
    canonical_url,
    brand_id = '',
  } = req.body;

  // Step 1: Get old image if new image is uploaded
  if (c_image) {
    const getOldImageQuery = "SELECT c_image FROM category WHERE id = ?";
    db.query(getOldImageQuery, [id], (err, results) => {
      if (err) {
        console.error("Error fetching old image:", err);
        return res.status(500).json({ error: "Database error while fetching image" });
      }

      const oldImage = results[0]?.c_image;
      if (oldImage) {
        const oldImagePath = path.join(__dirname, "../../../../client/public/upload/category", oldImage);
        fs.unlink(oldImagePath, (err) => {
          if (err) {
            console.warn("Old image not found or already deleted:", err.message);
          }
        });
      }

      // Proceed with updating category
      updateCategoryQuery();
    });
  } else {
    // No new image, just update category
    updateCategoryQuery();
  }

  function updateCategoryQuery() {
    const query = `
      UPDATE category SET 
        c_name = ?,
        c_title = ?,
        c_desc = ?,
        ${c_image ? 'c_image = ?,' : ''}
        meta_tag = ?,
        meta_keyword = ?,
        meta_desc = ?,
        canonical_url = ?,
        brand_id = ?,
        c_sub_category = ?
      WHERE id = ?
    `;

    const values = [
      c_name,
      c_title,
      c_desc,
      ...(c_image ? [c_image] : []),
      meta_tag,
      meta_keyword,
      meta_desc,
      canonical_url,
      brand_id,
      c_sub_category,
      id
    ];

    db.query(query, values, (err, results) => {
      if (err) {
        console.error("Error updating category:", err);
        return res.status(500).json({ error: "Database error during update" });
      }
      res.status(200).json({
        message: "Category updated successfully",
      });
    });
  }
};


const deleteCategory = (req, res) => {
  const { id } = req.params;

  // Step 1: Get the category image filename
  const getImageQuery = "SELECT c_image FROM category WHERE id = ?";
  db.query(getImageQuery, [id], (err, results) => {
    if (err) {
      console.error("Error fetching category image:", err);
      return res.status(500).json({ error: "Database error while fetching image" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Category not found" });
    }

    const imageName = results[0].c_image;

    // Step 2: Delete category from DB
    const deleteQuery = "DELETE FROM category WHERE id = ?";
    db.query(deleteQuery, [id], (err, results) => {
      if (err) {
        console.error("Error deleting category:", err);
        return res.status(400).json({ message: "category cannot be deleted because it is associated with Product" });
      }

      // Step 3: Delete the image file if exists
      if (imageName) {
        const imagePath = path.join(__dirname, "../../../../client/public/upload/category", imageName);
        fs.unlink(imagePath, (err) => {
          if (err) {
            console.warn("Image file not found or already deleted:", err.message);
          }
        });
      }

      res.status(200).json({
        message: "Category deleted successfully",
      });
    });
  });
};


const getCategoryById = (req, res) => {
  const { id } = req.params;

  const query = "SELECT * FROM category WHERE id = ?";
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching category:", err);
      return res.status(500).json({ error: "Database error" });
    }

    res.status(200).json(results[0]);
  });
};

const getCategoryByName = (req, res) => {
  const { c_name } = req.params;
  console.log("Category Name:", c_name);

  const query = "SELECT * FROM category WHERE LOWER(TRIM(c_name)) = ?";
  db.query(query, [c_name.trim().toLowerCase()], (err, results) => {
    if (err) {
      console.error("Error fetching getCategoryByName:", err);
      return res.status(500).json({ error: "Database error" });
    }

    res.status(200).json(results[0]);
  });
};

const getCategoryBySubCategory = (req, res) => {
  const { id } = req.params;

  const query = `SELECT * FROM category WHERE c_sub_category = ? `;

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching getCategoryBySubCategory:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results);
  });
};

const getSubCategoryAndBrandByZero = (req, res) => {
  const { id } = req.params;

  const query = `SELECT * FROM category WHERE c_sub_category = 0 AND brand_id = 0 `;

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching getCategoryBySubCategory:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results);
  });
};



const getBrandsBySubCategory = (req, res) => {
  const { id } = req.params;

  // const query = `
  //   SELECT DISTINCT b.id, b.b_name, b.b_image
  //   FROM category AS c
  //   JOIN brand AS b ON c.brand_id = b.id
  //   WHERE c.c_sub_category = ?
  // `;

const query = `
  SELECT DISTINCT b.id, b.b_name, b.b_image
  FROM category AS c
  JOIN brand AS b ON c.brand_id = b.id
  WHERE c.c_sub_category = ?
  ORDER BY CASE WHEN b_sort = 0 THEN 1 ELSE 0 END, 
    b.b_sort
`;


  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching brand data:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results); // returns unique brand list
  });
};


const updateStatus = (req, res) => {

  const { id } = req.params;
  const { status } = req.body;

  const query = "UPDATE category SET status = ? WHERE id = ?";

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
  getALLCategories,
  getCategoryByName,
  getCategoryBySubCategory,
  getBrandsBySubCategory,
  getSubCategoryAndBrandByZero,
  getSubCategoriesByCategory,
  addCategory,
  updateCategory,
  deleteCategory,
  getCategoryById,
  updateStatus
};
