const express = require("express");
const router = express.Router();
const product = require("../../controllers/product/product")
const { productFolder } = require("../../middleware/fileHandler")

router.post('/addProductSpecification', product.addProductSpecification);
router.get("/getProductSpecification/:id", product.getProductSpecification)
router.get("/getProductSpecificationById/:id", product.getProductSpecificationById)
router.post('/updateProductSpecification/:id', product.updateProductSpecification);
router.delete("/deleteProductSpecification/:id", product.deleteProductSpecification);


router.post("/addProduct", productFolder.fields([
  { name: "p_thumbnail", maxCount: 1 },
  { name: "p_brochure", maxCount: 1 },
]), product.addProduct);
router.post("/addProductImage", productFolder.fields([{ name: "p_image", maxCount: 10 }]), product.addProductImage);

router.get('/getProductImage/:id', product.getProductImage);
router.get("/getProductImageById/:id", product.getProductImageById);
router.put("/updateProductImage/:id", productFolder.fields([{ name: "p_image", maxCount: 10 }]), product.updateProductImage);
router.delete("/deleteProductImage/:id", product.deleteProductImage);

router.get("/getProduct", product.getProduct);
router.delete("/deleteProduct/:id", product.deleteProduct);
router.get("/getProductById/:id", product.getProductById);
router.put("/updateProduct/:id", productFolder.fields([
  { name: "p_thumbnail", maxCount: 1 },
  { name: "p_brochure", maxCount: 1 },
]), product.updateProduct);
router.put("/toggleProductStatus/:id", product.updateStatus);
router.put("/updateProductImageStatus/:id", product.updateProductImageStatus);

router.get("/getProductsWithCategory", product.getProductsWithCategory);
router.get("/getProductByModalId/:id", product.getProductByModalId);



module.exports = router;