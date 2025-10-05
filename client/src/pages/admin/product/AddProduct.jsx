import React, { useEffect, useState } from "react";
import { Home, ChevronRight, X } from "lucide-react";
import "../../../assets/css/pages/admin/admin.css";
import { Editor } from "@tinymce/tinymce-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axiosInstant from "../../../utils/axiosInstant";
import PDF from "../../../assets/images/PDF_file_icon.svg.png";

const API_URL = import.meta.env.VITE_API_URL;
const EDITOR_KEY = import.meta.env.VITE_EDITOR_KEY

const AddProduct = () => {
  const navigate = useNavigate();
  const tabs = ["General", "SEO", "Image", "Specifications"];
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [productId, setProductId] = useState(null);
  const [formData, setFormData] = useState({
    p_title: "",
    p_short_desc: "",
    p_long_desc: "",
    p_thumbnail: null,
    p_brochure: null,
    p_category_id: "",
    p_brand_id: "",
    suitable_value: "",
    suitable_key: "",
    oem_value: "",
    oem_key: "",
    meta_tag: [],
    meta_keyword: [],
    meta_desc: "",
    canonical_url: "",
  });
  const [selectedImages, setSelectedImages] = useState([]);
  const [addedImages, setAddedImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brand, setBrand] = useState([]);
  const [errors, setErrors] = useState({});
  // State for specifications
  const [addedSpecifications, setAddedSpecifications] = useState([]);
  const [specInput, setSpecInput] = useState({ spe_key: "", spe_value: "" });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getSubCategoriesByCategory`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast.error("Failed to fetch categories.");
    }
  };

  const fetchBrand = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getBrand`);
      setBrand(response.data);
    } catch (error) {
      console.error("Error fetching brand:", error);
      toast.error("Failed to fetch brands.");
    }
  };

  useEffect(() => {
    fetchBrand();
  }, []);

  const validateTab = (tabIndex) => {
    let newErrors = {};

    if (tabIndex === 0) {
      if (!formData.p_title.trim())
        newErrors.p_title = "Product Title is required";
      else if (!formData.p_thumbnail)
        newErrors.p_thumbnail = "Missing Thumbnail";
      else if (!formData.p_category_id)
        newErrors.p_category_id = "Missing Category";
      else if (!formData.p_brand_id) newErrors.p_brand_id = "Missing Brand";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFileChange = (e) => {
    const { name } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: e.target.files[0],
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleEditorChange = (field, content) => {
    setFormData((prev) => ({
      ...prev,
      [field]: content,
    }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleMetaInputChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    const trimmedValue = value.trim();
    if (trimmedValue && !formData[name].includes(trimmedValue)) {
      setFormData((prevData) => ({
        ...prevData,
        [name]: [...prevData[name], trimmedValue],
      }));
    }
    e.target.value = "";
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleRemoveItem = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: prevData[name].filter((item) => item !== value),
    }));
  };

  const handleMultipleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    const imageObjects = files.map((file, index) => ({
      id: Date.now() + index,
      file: file,
      image_title: "",
      image_height: "",
      image_width: "",
      image_alt_text: "",
    }));
    setSelectedImages(imageObjects);
    setErrors((prev) => ({ ...prev, images: "" }));
  };

  const handleImageDataChange = (id, field, value) => {
    setSelectedImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, [field]: value } : img))
    );
  };

  const handleRemoveSelectedImage = (id) => {
    setSelectedImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleSaveImages = async (e) => {
    e.preventDefault();
    if (selectedImages.length === 0) {
      toast.error("Please select at least one image.");
      return;
    }

    try {
      const savedImages = [];
      for (const image of selectedImages) {
        if (
          !image.image_title ||
          !image.image_height ||
          !image.image_width ||
          !image.image_alt_text
        ) {
          toast.error("Please fill all required fields for images.");
          return;
        }
        const imageData = new FormData();
        imageData.append("image_title", image.image_title);
        imageData.append("image_height", image.image_height);
        imageData.append("image_width", image.image_width);
        imageData.append("image_alt_text", image.image_alt_text);
        imageData.append("p_image", image.file);
        imageData.append("p_id", productId);

        const res = await axiosInstant.post(
          `${API_URL}/addProductImage`,
          imageData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        savedImages.push({
          ...image,
          id: res.data.imageId || image.id,
          saved: true,
        });
      }

      setAddedImages([...addedImages, ...savedImages]);
      setSelectedImages([]);
      toast.success("Images saved successfully");
    } catch (err) {
      console.error("Error saving images:", err);
      toast.error("Error saving images");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateTab(activeTabIndex)) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (activeTabIndex === 1) {
      try {
        const productData = new FormData();
        productData.append("p_title", formData.p_title);
        productData.append("p_short_desc", formData.p_short_desc);
        productData.append("p_long_desc", formData.p_long_desc);
        productData.append("p_thumbnail", formData.p_thumbnail);
        productData.append("p_brochure", formData.p_brochure);
        productData.append("p_category_id", formData.p_category_id);
        productData.append("p_brand_id", formData.p_brand_id);

        productData.append("suitable_key", formData.suitable_key);
        productData.append("suitable_value", formData.suitable_value);
        productData.append("oem_value", formData.oem_value);
        productData.append("oem_key", formData.oem_key);

        productData.append("meta_tag", JSON.stringify(formData.meta_tag));
        productData.append(
          "meta_keyword",
          JSON.stringify(formData.meta_keyword)
        );
        productData.append("meta_desc", formData.meta_desc);
        productData.append("canonical_url", formData.canonical_url);

        const res = await axiosInstant.post(
          `${API_URL}/addProduct`,
          productData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        const newProductId = res.data.productId;
        setProductId(newProductId);
        setActiveTabIndex(2);
        toast.success("Product saved successfully");
      } catch (err) {
        console.error("Error adding product:", err);
        toast.error("Error adding product");
      }
    } else if (activeTabIndex < tabs.length - 2) {
      setActiveTabIndex(activeTabIndex + 1);
    } else if (activeTabIndex === tabs.length - 2) {
      setActiveTabIndex(activeTabIndex + 1);
    }
  };

  const handleTabClick = (index) => {
    if (index > activeTabIndex) {
      if (!validateTab(activeTabIndex)) {
        toast.error("Please fill all required fields before proceeding.");
        return;
      }
      if ((index === 2 || index === 3) && !productId) {
        toast.error("Please submit the SEO tab to save the product first.");
        return;
      }
    }
    setActiveTabIndex(index);
  };

  const handleSpecInputChange = (e) => {
    const { name, value } = e.target;
    setSpecInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Modified handler to add specification directly to addedSpecifications
  const handleAddSpecification = (e) => {
    e.preventDefault();
    if (!specInput.spe_key.trim() || !specInput.spe_value.trim()) {
      toast.error("Please enter both specification key and value.");
      return;
    }

    const newSpec = {
      id: Date.now(),
      spe_key: specInput.spe_key.trim(),
      spe_value: specInput.spe_value.trim(),
    };
    setAddedSpecifications([...addedSpecifications, newSpec]);
    setSpecInput({ spe_key: "", spe_value: "" });
    setErrors((prev) => ({ ...prev, specifications: "" }));
    toast.success("Specification added successfully");
  };

  // New handler to remove specification from addedSpecifications
  const handleRemoveAddedSpecification = (id) => {
    setAddedSpecifications((prev) => prev.filter((spec) => spec.id !== id));
    toast.info("Specification removed");
  };

  const handleSubmitSpecifications = async (e) => {
    e.preventDefault();
    if (addedSpecifications.length === 0) {
      toast.error("Please add at least one specification before submitting.");
      return;
    }

    try {
      for (const spec of addedSpecifications) {
        const specData = {
          spe_key: spec.spe_key,
          spe_value: spec.spe_value,
          p_id: productId,
        };

        await axiosInstant.post(`${API_URL}/addProductSpecification`, specData);
      }
      toast.success("All specifications submitted successfully");
      navigate("/admin/product");
    } catch (err) {
      console.error("Error submitting specifications:", err);
      toast.error("Error submitting specifications");
    }
  };

  return (
    <div className="add_brand_container">
      <div className="add_brand_header">
        <h1 className="add_brand_title">Add Product</h1>
        <div className="breadcrumb">
          <Home size={16} className="breadcrumb_home" />
          <ChevronRight size={14} className="breadcrumb_separator" />
          <span className="breadcrumb_current">Add Product</span>
        </div>
      </div>

      <div className="form_container">
        <div className="form_tabs">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              className={`form_tab ${activeTabIndex === index ? "active" : ""}`}
              onClick={() => handleTabClick(index)}
            >
              {tab}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="form_content">
          {/* General Tab */}
          {activeTabIndex === 0 && (
            <div>
              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Product Title <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="p_title"
                    value={formData.p_title}
                    onChange={handleInputChange}
                    placeholder="Enter Product Title"
                    className="form_input"
                  />
                  {errors.p_title && (
                    <p className="error_text">{errors.p_title}</p>
                  )}
                </div>
              </div>

              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Product Short Description{" "}
                  </label>
                  <Editor
                    apiKey={`${EDITOR_KEY}`}
                    value={formData.p_short_desc}
                    onEditorChange={(content) =>
                      handleEditorChange("p_short_desc", content)
                    }
                    init={{
                      plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount',
                      toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
                    }}
                  />
                </div>
              </div>

              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Product Long Description
                  </label>
                  <Editor
                    apiKey={`${EDITOR_KEY}`}
                    value={formData.p_long_desc}
                    onEditorChange={(content) =>
                      handleEditorChange("p_long_desc", content)
                    }
                    init={{
                      plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount',
                      toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
                    }}
                  />

                </div>
              </div>

              <div className="form_row">
                <div className="form_group">
                  <label className="form_label">
                    Product Thumbnail <span className="required">*</span>
                  </label>
                  <div className="file_upload_container">
                    <input
                      type="file"
                      name="p_thumbnail"
                      id="thumbnail"
                      className="file_upload_input"
                      onChange={handleFileChange}
                      accept="image/*"
                    />
                    <label htmlFor="thumbnail" className="file_upload_button">
                      Choose file
                    </label>
                    <span className="file_upload_text">
                      {formData.p_thumbnail
                        ? formData.p_thumbnail.name
                        : "No file chosen"}
                    </span>
                  </div>

                  {formData.p_thumbnail && (
                    <div className="image_preview">
                      <img
                        src={URL.createObjectURL(formData.p_thumbnail)}
                        alt="Selected thumbnail"
                        style={{
                          maxWidth: "50px",
                          display: "block",
                          marginTop: "10px",
                        }}
                      />
                    </div>
                  )}
                  {errors.p_thumbnail && (
                    <p className="error_text">{errors.p_thumbnail}</p>
                  )}
                </div>

                <div className="form_group">
                  <label className="form_label">
                    Product Brochure
                  </label>
                  <div className="file_upload_container">
                    <input
                      type="file"
                      name="p_brochure"
                      id="brochure"
                      className="file_upload_input"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                    />
                    <label htmlFor="brochure" className="file_upload_button">
                      Choose file
                    </label>
                    <span className="file_upload_text">
                      {formData.p_brochure
                        ? formData.p_brochure.name
                        : "No file chosen"}
                    </span>
                  </div>

                  {formData.p_brochure && (
                    <div className="image_preview">
                      <img
                        src={PDF}
                        alt="Selected brochure"
                        style={{
                          maxWidth: "30px",
                          display: "block",
                          marginTop: "10px",
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Choose Category <span className="required">*</span>
                  </label>
                  <select
                    name="p_category_id"
                    value={formData.p_category_id}
                    onChange={handleInputChange}
                    className="form_select"
                  >
                    <option value="">Choose Category</option>
                    {categories.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.c_name}
                      </option>
                    ))}
                  </select>
                  {errors.p_category_id && (
                    <p className="error_text">{errors.p_category_id}</p>
                  )}
                </div>
              </div>
              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Choose Brand <span className="required">*</span>
                  </label>
                  <select
                    name="p_brand_id"
                    value={formData.p_brand_id}
                    onChange={handleInputChange}
                    className="form_select"
                  >
                    <option value="">Choose Brand</option>
                    {brand.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.b_name}
                      </option>
                    ))}
                  </select>
                  {errors.p_brand_id && (
                    <p className="error_text">{errors.p_brand_id}</p>
                  )}
                </div>
              </div>

              <div className="form_row">
                <div className="form_group">
                  <label className="form_label">
                    Suitable For Make/Model key{" "}
                  </label>
                  <input
                    type="text"
                    name="suitable_key"
                    value={formData.suitable_key}
                    className="form_input"
                    placeholder="Enter Product Suitable key"
                    onChange={handleInputChange}
                  />

                  {errors.suitable_key && (
                    <p className="error_text">{errors.suitable_key}</p>
                  )}
                </div>

                <div className="form_group">
                  <label className="form_label">
                    Suitable For Make/Model Value
                  </label>
                  <input
                    type="text"
                    name="suitable_value"
                    value={formData.suitable_value}
                    className="form_input"
                    placeholder="Enter Product Suitable Value"
                    onChange={handleInputChange}
                  />

                  {errors.suitable_value && (
                    <p className="error_text">{errors.suitable_value}</p>
                  )}
                </div>
              </div>

              <div className="form_row">
                <div className="form_group">
                  <label className="form_label">
                    OEM Part Numbers key 
                  </label>
                  <input
                    type="text"
                    name="oem_key"
                    value={formData.oem_key}
                    className="form_input"
                    placeholder="Enter Product Oem key"
                    onChange={handleInputChange}
                  />

                  {errors.oem_key && (
                    <p className="error_text">{errors.oem_key}</p>
                  )}
                </div>

                <div className="form_group">
                  <label className="form_label">
                    OEM Part Numbers  Value
                  </label>
                  <input
                    type="text"
                    name="oem_value"
                    value={formData.oem_value}
                    className="form_input"
                    placeholder="Enter Product Oem Value"
                    onChange={handleInputChange}
                  />

                  {errors.oem_value && (
                    <p className="error_text">{errors.oem_value}</p>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* SEO Tab */}
          {activeTabIndex === 1 && (
            <div>
              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Meta Tag
                  </label>
                  <input
                    type="text"
                    name="meta_tag"
                    onKeyDown={(e) =>
                      e.key === "Enter" || e.key === ","
                        ? handleMetaInputChange(e)
                        : null
                    }
                    placeholder="Enter meta tag and press Enter or comma"
                    className="form_input"
                  />
                </div>
              </div>

              <div className="selected_items">
                <ul>
                  {formData.meta_tag.map((tag, index) => (
                    <li key={index}>
                      <div>{tag}</div>
                      <button
                        onClick={() => handleRemoveItem("meta_tag", tag)}
                        aria-label={`Remove ${tag}`}
                        type="button"
                      >
                        <X size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Meta Keyword
                  </label>
                  <input
                    type="text"
                    name="meta_keyword"
                    onKeyDown={(e) =>
                      e.key === "Enter" || e.key === ","
                        ? handleMetaInputChange(e)
                        : null
                    }
                    placeholder="Enter meta keyword and press Enter or comma"
                    className="form_input"
                  />
                </div>
              </div>

              <div className="selected_items">
                <ul>
                  {formData.meta_keyword.map((keyword, index) => (
                    <li key={index}>
                      <div>{keyword}</div>
                      <button
                        onClick={() =>
                          handleRemoveItem("meta_keyword", keyword)
                        }
                        aria-label={`Remove ${keyword}`}
                        type="button"
                      >
                        <X size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Meta Description
                  </label>
                  <textarea
                    name="meta_desc"
                    value={formData.meta_desc}
                    onChange={handleInputChange}
                    className="form_input"
                    placeholder="Enter meta description"
                  />
                </div>
              </div>

              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Canonical URL
                  </label>
                  <input
                    type="text"
                    name="canonical_url"
                    value={formData.canonical_url}
                    onChange={handleInputChange}
                    placeholder="Enter canonical URL"
                    className="form_input"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTabIndex < 2 && (
            <div className="form_actions">
              <button type="submit" className="btn_save">
                {activeTabIndex === 0 ? "SAVE & NEXT" : "SUBMIT & NEXT"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin/product")}
                className="btn_cancel"
              >
                CANCEL
              </button>
            </div>
          )}
        </form>

        {/* Image Tab */}
        {activeTabIndex === 2 && productId && (
          <div className="form_content" style={{ marginTop: "-7%" }}>
            <div className="product_images_section">
              <h2 className="images_section_title">Product Images</h2>

              <form onSubmit={handleSaveImages}>
                <div className="images_upload_section">
                  <div className="file_upload_container">
                    <input
                      type="file"
                      id="multiple_images"
                      className="images_file_input"
                      multiple
                      accept="image/*"
                      onChange={handleMultipleImageSelect}
                    />
                    <label
                      htmlFor="multiple_images"
                      className="file_upload_button"
                    >
                      Choose files
                    </label>
                    <span className="file_upload_text">
                      {selectedImages.length > 0
                        ? `${selectedImages.length} files selected`
                        : "No files selected"}
                    </span>
                  </div>
                  {errors.images && (
                    <p className="error_text">{errors.images}</p>
                  )}
                </div>

                {selectedImages.length > 0 && (
                  <div className="images_preview_section">
                    <div className="images_preview_header">
                      <div className="preview_col">Image</div>
                      <div className="preview_col">Title</div>
                      <div className="preview_col">Width</div>
                      <div className="preview_col">Height</div>
                      <div className="preview_col">Alternative Text</div>
                      <div className="preview_col">Action</div>
                    </div>

                    {selectedImages.map((image) => (
                      <div key={image.id} className="images_preview_row">
                        <div className="preview_col image_preview">
                          <img
                            src={URL.createObjectURL(image.file)}
                            alt="Preview"
                            className="preview_thumbnail"
                          />
                        </div>
                        <div className="preview_col">
                          <input
                            type="text"
                            value={image.image_title}
                            onChange={(e) =>
                              handleImageDataChange(
                                image.id,
                                "image_title",
                                e.target.value
                              )
                            }
                            placeholder="Image Title"
                            className="preview_input"
                            required
                          />
                        </div>
                        <div className="preview_col">
                          <input
                            type="text"
                            value={image.image_width}
                            onChange={(e) =>
                              handleImageDataChange(
                                image.id,
                                "image_width",
                                e.target.value
                              )
                            }
                            placeholder="Width"
                            className="preview_input"
                            required
                          />
                        </div>
                        <div className="preview_col">
                          <input
                            type="text"
                            value={image.image_height}
                            onChange={(e) =>
                              handleImageDataChange(
                                image.id,
                                "image_height",
                                e.target.value
                              )
                            }
                            placeholder="Height"
                            className="preview_input"
                            required
                          />
                        </div>
                        <div className="preview_col">
                          <input
                            type="text"
                            value={image.image_alt_text}
                            onChange={(e) =>
                              handleImageDataChange(
                                image.id,
                                "image_alt_text",
                                e.target.value
                              )
                            }
                            placeholder="Alternative Text"
                            className="preview_input"
                            required
                          />
                        </div>
                        <div className="preview_col">
                          <button
                            onClick={() => handleRemoveSelectedImage(image.id)}
                            className="remove_image_btn"
                            title="Remove Image"
                            type="button"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {selectedImages.length > 0 && (
                  <div className="form_actions">
                    <button type="submit" className="btn_save">
                      SAVE IMAGES
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedImages([])}
                      className="btn_cancel"
                    >
                      CANCEL
                    </button>
                  </div>
                )}
              </form>

              <div className="image_table_container">
                <table className="image_table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>IMAGE</th>
                      <th>TITLE</th>
                      <th>HEIGHT</th>
                      <th>WIDTH</th>
                      <th>ALT TEXT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {addedImages.length > 0 ? (
                      addedImages.map((img, index) => (
                        <tr key={img.id || index}>
                          <td>{index + 1}</td>
                          <td>
                            <img
                              src={URL.createObjectURL(img.file)}
                              alt={img.image_alt_text || "Saved image"}
                              width="50"
                            />
                          </td>
                          <td>{img.image_title}</td>
                          <td>{img.image_height}</td>
                          <td>{img.image_width}</td>
                          <td>{img.image_alt_text}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="8"
                          style={{ textAlign: "center", padding: "8px" }}
                        >
                          No images saved yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="form_actions">
                <button
                  type="button"
                  onClick={() => navigate("/admin/product")}
                  className="btn_cancel"
                >
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Specifications Tab */}
        {activeTabIndex === 3 && productId && (
          <div className="form_content" style={{ marginTop: "-7%" }}>
            <div className="product_specifications_section">
              <h2 className="specifications_section_title">Product Specifications</h2>

              <form onSubmit={(e) => e.preventDefault()}>
                <div className="specifications_input_section">
                  <div className="form_row specification_input_row">
                    <div className="form_group">
                      <label className="form_label">
                        Specification Key <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="spe_key"
                        value={specInput.spe_key}
                        onChange={handleSpecInputChange}
                        placeholder="Enter Specification Key"
                        className="form_input"
                      />
                    </div>
                    <div className="form_group">
                      <label className="form_label">
                        Specification Value <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="spe_value"
                        value={specInput.spe_value}
                        onChange={handleSpecInputChange}
                        placeholder="Enter Specification Value"
                        className="form_input"
                      />
                    </div>
                  </div>
                  <div className="form_actions">
                    <button
                      type="button"
                      onClick={handleAddSpecification}
                      className="btn_save"
                    >
                      ADD SPECIFICATION
                    </button>
                  </div>
                </div>
              </form>

              <div className="specification_table_container">
                <table className="specification_table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>KEY</th>
                      <th>VALUE</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {addedSpecifications.length > 0 ? (
                      addedSpecifications.map((spec, index) => (
                        <tr key={spec.id || index}>
                          <td>{index + 1}</td>
                          <td>{spec.spe_key}</td>
                          <td>{spec.spe_value}</td>
                          <td>
                            <button
                              onClick={() =>
                                handleRemoveAddedSpecification(spec.id)
                              }
                              className="remove_spec_btn"
                              title="Remove Specification"
                            >
                              <X size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="4"
                          style={{ textAlign: "center", padding: "8px" }}
                        >
                          No specifications added yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="form_actions">
                <button
                  type="button"
                  onClick={handleSubmitSpecifications}
                  className="btn_save"
                >
                  SUBMIT
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/admin/product")}
                  className="btn_cancel"
                >
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddProduct; 
