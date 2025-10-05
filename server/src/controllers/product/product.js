const db = require("../../connection/db");
const fs = require('fs');
const path = require('path');

const getProduct = (req, res) => {
    const query = "SELECT * FROM product";
    db.query(query, (err, results) => {
        if (err) {
            console.error("Error fetching products:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results);
    });
};

const getProductsWithCategory = (req, res) => {
    const query = `
    SELECT p.*, c.c_name AS category_name ,b.b_name AS brand_name
    FROM product AS p
    JOIN category AS c ON p.p_category_id = c.id
    JOIN brand AS b ON p.p_brand_id = b.id
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching products with category:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.status(200).json(results);
    });
};

const getProductById = (req, res) => {
    const productId = req.params.id;

    const query = `
  SELECT p.*, b.b_name AS brand_name 
  FROM product AS p 
  JOIN brand AS b ON p.p_brand_id = b.id 
  WHERE p.id = ?
`;

    // const query = "SELECT * FROM product WHERE id = ?";
    db.query(query, [productId], (err, results) => {
        if (err) {
            console.error("Error fetching product:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results[0]);
    });
}

const getProductByModalId = (req, res) => {
    const { id } = req.params;

    const query = "SELECT * FROM product WHERE p_category_id = ?";

    db.query(query, [id], (err, results) => {
        if (err) {
            console.error("Error fetching product:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results);
    });
}

const addProduct = (req, res) => {
    const {
        p_title,
        p_short_desc,
        p_long_desc,
        p_category_id,
        p_brand_id,
        suitable_value,
        suitable_key,
        oem_value,
        oem_key,
        meta_tag,
        meta_keyword,
        meta_desc,
        canonical_url
    } = req.body;

    const p_thumbnail = req.files && req.files.p_thumbnail ? req.files.p_thumbnail[0].filename : req.body.p_thumbnail || null
    const p_brochure = req.files && req.files.p_brochure ? req.files.p_brochure[0].filename : req.body.p_brochure || null

    const query = `
        INSERT INTO product (
            p_title, p_short_desc, p_long_desc,
            p_thumbnail, p_brochure, p_category_id,p_brand_id,suitable_value, suitable_key,oem_value,oem_key,
            meta_tag, meta_keyword, meta_desc, canonical_url
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        p_title,
        p_short_desc,
        p_long_desc,
        p_thumbnail,
        p_brochure,
        p_category_id,
        p_brand_id,
        suitable_value,
        suitable_key,
        oem_value,
        oem_key,
        meta_tag,
        meta_keyword,
        meta_desc,
        canonical_url
    ];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error("Error adding product:", err);
            return res.status(500).json({ error: "Database error" });
        }

        // Return the product ID along with success message
        res.status(201).json({
            message: "Product added successfully",
            productId: results.insertId,
            id: results.insertId // Alternative property name

        });

    });
};

const deleteProduct = (req, res) => {
    const productId = req.params.id;

    const productQuery = "SELECT p_thumbnail, p_brochure FROM product WHERE id = ?";
    db.query(productQuery, [productId], (err, productResult) => {
        if (err) {
            console.error("Error fetching product:", err);
            return res.status(500).json({ error: "Database error" });
        }

        if (productResult.length === 0) {
            return res.status(404).json({ error: "Product not found" });
        }

        const product = productResult[0];
        const uploadDir = path.join(__dirname, '../../../../client/public/upload/product');

        // Step 2: Delete all associated product images from DB
        const imageQuery = "SELECT p_image FROM p_images WHERE p_id  = ?";
        db.query(imageQuery, [productId], (imgErr, imgResults) => {
            if (imgErr) {
                console.error("Error fetching product images:", imgErr);
                return res.status(500).json({ error: "Database error" });
            }
            // Delete image files from filesystem
            imgResults.forEach(img => {
                const imgPath = path.join(uploadDir, img.p_image);
                if (fs.existsSync(imgPath)) {
                    fs.unlink(imgPath, err => {
                        if (err) console.error("Error deleting product image file:", err);
                    });
                }
            });

            // Delete from p_images table
            const deleteImagesQuery = "DELETE FROM p_images WHERE p_id = ?";
            db.query(deleteImagesQuery, [productId], (delImgErr) => {
                if (delImgErr) {
                    console.error("Error deleting images from DB:", delImgErr);
                    return res.status(500).json({ error: "Database error" });
                }

                // Step 3: Delete thumbnail & brochure files
                if (product.p_thumbnail) {
                    const thumbPath = path.join(uploadDir, product.p_thumbnail);
                    if (fs.existsSync(thumbPath)) {
                        fs.unlink(thumbPath, err => {
                            if (err) console.error("Error deleting thumbnail:", err);
                        });
                    }
                }

                if (product.p_brochure) {
                    const brochurePath = path.join(uploadDir, product.p_brochure);
                    if (fs.existsSync(brochurePath)) {
                        fs.unlink(brochurePath, err => {
                            if (err) console.error("Error deleting brochure:", err);
                        });
                    }
                }

                // Step 4: Delete the product itself
                const deleteProductQuery = "DELETE FROM product WHERE id = ?";
                db.query(deleteProductQuery, [productId], (delProdErr, delProdResult) => {
                    if (delProdErr) {
                        console.error("Error deleting product:", delProdErr);
                        return res.status(500).json({ message: "Database error" });
                    }

                    res.status(200).json({ message: "Product and all associated data deleted successfully" });
                });
            });
        });
    });
};

const updateProduct = (req, res) => {
    const productId = req.params.id;
    const {
        p_title,
        p_short_desc,
        p_long_desc,
        p_category_id,
        p_brand_id,
        suitable_value,
        suitable_key,
        oem_value,
        oem_key,
        meta_tag,
        meta_keyword,
        meta_desc,
        canonical_url,
    } = req.body;

    // Fetch the existing product to get current thumbnail and brochure
    db.query("SELECT p_thumbnail, p_brochure FROM product WHERE id = ?", [productId], (err, results) => {
        if (err) {
            console.error("Error fetching product:", err);
            return res.status(500).json({ error: "Database error" });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: "Product not found" });
        }

        const existingProduct = results[0];
        const p_thumbnail = req.files && req.files.p_thumbnail ? req.files.p_thumbnail[0].filename : existingProduct.p_thumbnail;
        const p_brochure = req.files && req.files.p_brochure ? req.files.p_brochure[0].filename : existingProduct.p_brochure;

        // Delete old files if new ones are uploaded (optional)

        if (req.files && req.files.p_thumbnail && existingProduct.p_thumbnail) {
            const oldThumbnailPath = path.resolve(__dirname, '../../../../client/public/upload/product', existingProduct.p_thumbnail);
            try {
                if (fs.existsSync(oldThumbnailPath)) {
                    fs.unlinkSync(oldThumbnailPath);
                }
            } catch (unlinkErr) {
                console.error("Error deleting old thumbnail:", unlinkErr);
            }
        }
        if (req.files && req.files.p_brochure && existingProduct.p_brochure) {
            const oldBrochurePath = path.resolve(__dirname, '../../../../client/public/upload/product', existingProduct.p_brochure);
            try {
                if (fs.existsSync(oldBrochurePath)) {
                    fs.unlinkSync(oldBrochurePath);
                }
            } catch (unlinkErr) {
                console.error("Error deleting old brochure:", unlinkErr);
            }
        }

        const query = `
            UPDATE product
            SET 
                p_title = ?, 
                p_short_desc = ?, 
                p_long_desc = ?, 
                p_thumbnail = ?, 
                p_brochure = ?, 
                p_category_id = ?, 
                p_brand_id = ?,
                suitable_value =?,
                suitable_key =?,
                oem_value =?,
                oem_key =?,
                meta_tag = ?, 
                meta_keyword = ?, 
                meta_desc = ?, 
                canonical_url = ?
            WHERE id = ?
        `;

        const values = [
            p_title || existingProduct.p_title,
            p_short_desc || existingProduct.p_short_desc,
            p_long_desc || existingProduct.p_long_desc,
            p_thumbnail,
            p_brochure,
            p_category_id || existingProduct.p_category_id,
            p_brand_id || existingProduct.p_brand_id,
            suitable_value,
            suitable_key,
            oem_value,
            oem_key,
            meta_tag || existingProduct.meta_tag,
            meta_keyword || existingProduct.meta_keyword,
            meta_desc || existingProduct.meta_desc,
            canonical_url || existingProduct.canonical_url,
            productId
        ];

        db.query(query, values, (err, results) => {
            if (err) {
                console.error("Error updating product:", err);
                return res.status(500).json({ error: "Database error" });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: "Product not found" });
            }
            res.status(200).json({ message: "Product updated successfully" });
        });
    });
};

const updateStatus = (req, res) => {

    const { id } = req.params;
    const { status } = req.body;

    const query = "UPDATE product SET status = ? WHERE id = ?";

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

const addProductImage = (req, res) => {
    const {
        image_title,
        image_height,
        image_width,
        image_alt_text,
        p_id
    } = req.body;

    const p_image = req.files && req.files.p_image ? req.files.p_image[0].filename : req.body.p_image || null


    // Validation (optional)
    // if (!image_title || !image_height || !image_width || !p_image || !p_brochure || !image_alt_text) {
    //   return res.status(400).json({ error: "All fields are required" });
    // }

    const query = `INSERT INTO p_images (image_title, image_height, image_width, p_image, image_alt_text,p_id) VALUES (?, ?, ?, ?, ?, ?)`;

    const values = [
        image_title,
        image_height,
        image_width,
        p_image,
        image_alt_text,
        p_id
    ];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error("Error adding product:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(201).json({ message: "Product added successfully" });
    });
};

const getProductImage = (req, res) => {
    const id = req.params.id;
    const query = 'SELECT * FROM p_images WHERE id = ?';
    db.query(query, [id], (err, results) => {
        if (err) {
            console.error("Error fetching product image:", err);
            return res.status(500).json({ error: "Database error" });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: "Image not found" });
        }
        res.status(200).json(results[0]);
    });
};

const getProductImageById = (req, res) => {
    const productId = req.params.id;
    const query = "SELECT * FROM p_images WHERE p_id = ?";
    db.query(query, [productId], (err, results) => {
        if (err) {
            console.error("Error fetching product images:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results);
    });
}

const updateProductImage = (req, res) => {
    const imageId = req.params.id;
    const { image_title, image_height, image_width, image_alt_text } = req.body; // Remove p_id from destructuring
    const p_image = req.files && req.files.p_image ? req.files.p_image[0].filename : req.body.p_image || null;

    // Fetch the existing image to get the old image file (if needed for deletion)
    db.query("SELECT p_image FROM p_images WHERE id = ?", [imageId], (err, results) => {
        if (err) {
            console.error("Error fetching product image:", err);
            return res.status(500).json({ error: "Database error" });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: "Image not found" });
        }

        const oldImage = results[0].p_image;

        // If a new image is uploaded, delete the old one (optional, if file deletion is implemented)
        if (p_image && oldImage) {
            const oldImagePath = path.resolve(__dirname, '../../../../client/public/upload/product', oldImage);
            try {
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            } catch (unlinkErr) {
                console.error("Error deleting old image:", unlinkErr);
            }
        }

        // Update the image record without touching p_id
        const query = `
            UPDATE p_images
            SET 
              image_title = ?, 
              image_height = ?, 
              image_width = ?, 
              p_image = ?, 
              image_alt_text = ?
            WHERE id = ?
        `;

        const values = [
            image_title || '',
            image_height || '',
            image_width || '',
            p_image || oldImage, // Keep the old image if no new one is uploaded
            image_alt_text || '',
            imageId
        ];

        db.query(query, values, (err, results) => {
            if (err) {
                console.error("Error updating product image:", err);
                return res.status(500).json({ error: "Database error" });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: "Image not found" });
            }
            res.status(200).json({
                message: "Product image updated successfully",
                filename: p_image || oldImage // Return the filename for frontend to update the image URL
            });
        });
    });
};

const deleteProductImage = (req, res) => {
    const imageId = req.params.id;
    const fs = require('fs');
    const path = require('path');

    // First, fetch the image filename from the database
    const selectQuery = "SELECT p_image FROM p_images WHERE id = ?";
    db.query(selectQuery, [imageId], (err, results) => {
        if (err) {
            console.error("Error fetching product image:", err);
            return res.status(500).json({ error: "Database error" });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: "Image not found" });
        }

        const imageFilename = results[0].p_image;

        // Delete the image record from the database
        const deleteQuery = "DELETE FROM p_images WHERE id = ?";
        db.query(deleteQuery, [imageId], (err, results) => {
            if (err) {
                console.error("Error deleting product image:", err);
                return res.status(500).json({ error: "Database error" });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: "Image not found" });
            }

            // Delete the physical file from the server
            if (imageFilename) {
                const imagePath = path.resolve(__dirname, '../../../../client/public/upload/product', imageFilename);
                try {
                    if (fs.existsSync(imagePath)) {
                        fs.unlinkSync(imagePath);
                    } else {
                        console.warn(`File not found on server: ${imagePath}`);
                    }
                } catch (unlinkErr) {
                    console.error("Error deleting image file:", unlinkErr);
                    // Note: We don't return an error response here to avoid failing the API call
                    // since the database record is already deleted successfully
                }
            }

            res.status(200).json({ message: "Product image deleted successfully" });
        });
    });
};

const updateProductImageStatus = (req, res) => {

    const id = req.params.id;
    const { status } = req.body;

    console.log("Updating status for image ID:", id, "to status:", status);

    const query = "UPDATE p_images SET status = ? WHERE id = ?";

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


const addProductSpecification = (req, res) => {
    const { spe_key, spe_value, p_id } = req.body;
    const query = 'INSERT INTO p_specifications (spe_key, spe_value, p_id) VALUES (?, ?, ?)';
    const values = [spe_key, spe_value, p_id];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error('Error adding specification:', err);
            return res.status(500).json({ error: 'Failed to add specification due to a database error' });
        }
        res.status(201).json({
            message: 'Specification added successfully',
            specification: {
                id: results.insertId,
                spe_key,
                spe_value,
                p_id
            }
        });
    });
};

const getProductSpecification = (req, res) => {
    const id = req.params.id;
    const query = 'SELECT * FROM p_specifications WHERE id = ?';
    db.query(query, [id], (err, results) => {
        if (err) {
            console.error("Error fetching specification:", err);
            return res.status(500).json({ error: "Database error", details: err.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: "Specification not found" });
        }
        res.status(200).json(results[0]);
    });
};

const getProductSpecificationById = (req, res) => {
    const productId = req.params.id;
    const query = "SELECT * FROM p_specifications WHERE p_id = ?";
    db.query(query, [productId], (err, results) => {
        if (err) {
            console.error("Error fetching specifications:", err);
            return res.status(500).json({ error: "Database error", details: err.message });
        }
        res.status(200).json(results);
    });
};

const updateProductSpecification = (req, res) => {
    const id = req.params.id;
    const { spe_key, spe_value } = req.body;

    if (!spe_key && !spe_value) {
        return res.status(400).json({ error: "At least one field (spe_key or spe_value) is required" });
    }

    const query = `
    UPDATE p_specifications
    SET 
      spe_key = ?, 
      spe_value = ?
    WHERE id = ?
  `;

    const values = [
        spe_key || null,
        spe_value || null,
        id
    ];

    db.query(query, values, (err, results) => {
        if (err) {
            console.error("Error updating product specification:", err);
            return res.status(500).json({ error: "Database error", details: err.message });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: "Specification not found" });
        }
        res.status(200).json({
            message: "Product specification updated successfully",
        });
    });
};

const deleteProductSpecification = (req, res) => {
    const id = req.params.id;
    const query = 'DELETE FROM p_specifications WHERE id = ?';

    db.query(query, [id], (err, results) => {
        if (err) {
            console.error("Error deleting specification:", err);
            return res.status(500).json({ error: "Database error", details: err.message });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: "Specification not found" });
        }
        res.status(200).json({ message: "Specification deleted successfully" });
    });
};

module.exports = {
    addProduct,
    addProductImage,
    getProductImage,
    getProductImageById,
    updateProductImage,
    deleteProductImage,
    getProduct,
    deleteProduct,
    getProductById,
    updateProduct,
    updateStatus,
    updateProductImageStatus,
    getProductsWithCategory,
    getProductByModalId,
    addProductSpecification,
    getProductSpecification,
    getProductSpecificationById,
    updateProductSpecification,
    deleteProductSpecification
};
