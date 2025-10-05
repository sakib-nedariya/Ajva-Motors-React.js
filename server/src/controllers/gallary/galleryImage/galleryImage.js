const db = require("../../../connection/db");
const fs = require("fs");
const path = require("path");

// GET all gallery details
const getGalleryImage = (req, res) => {
  const query = `SELECT g.*, c.cat_title AS gallery_cat_title
   FROM gallery AS g
   JOIN gallery_category AS c ON g.gallery_cat_id = c.id`;
  db.query(query, (err, result) => {
    if (err) {
      console.error("Error fetching gallery_category:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(result);
  });
};


// ADD  Gallery image
const addGalleryImage = (req, res) => {
  const gallery_image =
    req.files && req.files.gallery_image
      ? req.files.gallery_image[0].filename
      : req.body.gallery_image || null;

  const { gallery_title, gallery_cat_id } = req.body;

  const query =
    "INSERT INTO gallery (gallery_title, gallery_image, gallery_cat_id) VALUES (?,?,?)";
  const VALUES = [gallery_title, gallery_image, gallery_cat_id];
  db.query(query, VALUES, (err, result) => {
    if (err) {
      console.error("Error adding  Gallery details:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res
      .status(201)
      .json({ message: " Gallery details added", id: result.insertId });
  });
};

// get All Gallery Image
const getAllGalleryImageById = (req, res) => {
  const { id } = req.params;
  const query = `SELECT * FROM gallery WHERE gallery_cat_id = ?`;
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("Error fetching gallery details:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(result);
  });
}

// update All Gallery Image
const updateAllGalleryImage = async (req, res) => {
  const { id } = req.params;
  const { gallery_title, gallery_cat_id, existing_image } = req.body;


  // Determine the image to store in the database
  const gallery_image =
    req.files && req.files.gallery_image && req.files.gallery_image[0]
      ? req.files.gallery_image[0].filename
      : existing_image || null;

  try {
    // If a new image is uploaded and an existing image is provided, delete the old image
    if (req.files && req.files.gallery_image && existing_image) {
      const oldImagePath = path.join(__dirname, '../../../../../client/public/upload/gallery', existing_image);
      try {
        await fs.promises.unlink(oldImagePath); // Use fs.promises.unlink
      } catch (err) {
        // Log specific error details but don't fail the request
        console.warn(`Failed to delete old image ${existing_image}: ${err.message}`);
      }
    }

    // Update the database
    const query =
      "UPDATE gallery SET gallery_title = ?, gallery_image = ?, gallery_cat_id = ? WHERE id = ?";
    const values = [gallery_title, gallery_image, gallery_cat_id, id];

    db.query(query, values, (err, result) => {
      if (err) {
        console.error("Error updating gallery details:", err);
        return res.status(500).json({ error: "Database error" });
      }

      res.status(200).json({ message: "Gallery details updated" });
    });
  } catch (error) {
    console.error("Error processing image update:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

// delete All Gallery Image
const deleteAllGalleryImage = (req, res) => {
  const { id } = req.params;

  // Step 1: Get image filename from DB
  const getQuery = "SELECT gallery_image FROM gallery WHERE gallery_cat_id = ?";
  db.query(getQuery, [id], (err, results) => {
    if (err) {
      console.error("Error fetching image:", err);
      return res.status(500).json({ error: "Database error" });
    }



    // Delete image files one by one
    results.forEach((row) => {
      const imagePath = path.join(__dirname, "../../../../../client/public/upload/gallery", row.gallery_image);
      fs.unlink(imagePath, (err) => {
        if (err) {
          console.warn("Image not found or already deleted:", imagePath);
        }
      });
    });

    // Step 2: Delete from DB
    const deleteQuery = "DELETE FROM gallery WHERE gallery_cat_id = ?";
    db.query(deleteQuery, [id], (err, result) => {
      if (err) {
        console.error("Error deleting gallery details:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.status(200).json({ message: "Gallery details and images deleted" });
    });
  });
};




// single update or delete 
// Get single gallery image by ID
const getGalleryImageById = (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM gallery WHERE id = ?';
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error fetching gallery image:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Gallery image not found' });
    }
    res.status(200).json(results);
  });
};


// Delete single gallery image
const deleteGalleryImage = (req, res) => {
  const { id } = req.params;

  // Step 1: Get the image filename from DB
  const selectQuery = 'SELECT gallery_image FROM gallery WHERE id = ?';
  db.query(selectQuery, [id], (selectErr, selectResult) => {
    if (selectErr) {
      console.error('Error fetching gallery image:', selectErr);
      return res.status(500).json({ error: 'Database error while fetching image' });
    }


    const imageName = selectResult[0].gallery_image;

    const imagePath = path.join(__dirname, '../../../../../client/public/upload/gallery', imageName);


    // Step 2: Delete image from filesystem
    fs.unlink(imagePath, (fsErr) => {
      if (fsErr) {
        console.error('Error deleting image file:', fsErr);
        return res.status(500).json({ error: 'Failed to delete image file' });
      }


      // Step 3: Delete image record from DB
      const deleteQuery = 'DELETE FROM gallery WHERE id = ?';
      db.query(deleteQuery, [id], (deleteErr) => {
        if (deleteErr) {
          console.error('Error deleting gallery record:', deleteErr);
          return res.status(500).json({ error: 'Database error during delete' });
        }


        res.status(200).json({ message: 'Gallery image deleted successfully' });
      });
    });
  });
};






// Update single gallery image
const updateGalleryImage = async (req, res) => {
  const { id } = req.params;
  const { gallery_title, gallery_cat_id } = req.body;

  const newImage =
    req.files && req.files['gallery_image'] && req.files['gallery_image'][0]
      ? req.files['gallery_image'][0].filename
      : null;


  // Step 1: Validation
  if (!gallery_title || !gallery_cat_id || !newImage) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Step 2: Fetch existing image name from DB
    const getQuery = 'SELECT gallery_image FROM gallery WHERE id = ?';
    db.query(getQuery, [id], async (err, result) => {
      if (err) {
        console.error('Error fetching existing image:', err);
        return res.status(500).json({ error: 'Database fetch error' });
      }

      const existingImage = result[0]?.gallery_image;
      if (existingImage) {
        const oldImagePath = path.join(__dirname, '../../../../../client/public/upload/gallery', existingImage);


        // Step 3: Delete old image from folder
        try {
          await fs.promises.unlink(oldImagePath);
        } catch (unlinkErr) {
          console.warn(`Failed to delete old image "${existingImage}": ${unlinkErr.message}`);
        }
      }

      // Step 4: Update gallery with new data
      const updateQuery = `
        UPDATE gallery 
        SET gallery_title = ?, gallery_image = ?, gallery_cat_id = ? 
        WHERE id = ?
      `;
      const values = [gallery_title, newImage, gallery_cat_id, id];

      db.query(updateQuery, values, (updateErr) => {
        if (updateErr) {
          console.error('Error updating gallery image:', updateErr);
          return res.status(500).json({ error: 'Database update error' });
        }

        res.status(200).json({ message: 'Gallery image updated successfully' });
      });
    });
  } catch (error) {
    console.error('Error in updateGalleryImage:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};







module.exports = {
  getGalleryImage,
  addGalleryImage,
  getAllGalleryImageById,
  updateAllGalleryImage,
  deleteAllGalleryImage,


  getGalleryImageById,
  deleteGalleryImage,
  updateGalleryImage,
};
