import React, { useEffect, useState } from "react";
import { Home, ChevronRight, X, Edit, Trash2 } from "lucide-react";
import "../../../assets/css/pages/admin/admin.css";
import { Editor } from "@tinymce/tinymce-react";
import { useNavigate, useParams } from "react-router-dom";
import PDF from "../../../assets/images/PDF_file_icon.svg.png";
import axiosInstant from "../../../utils/axiosInstant";
import { toast } from 'react-toastify';
import "../../../components/DeleteModal"
import DeleteModal from "../../../components/DeleteModal";

const API_URL = import.meta.env.VITE_API_URL;
const EDITOR_KEY = import.meta.env.VITE_EDITOR_KEY

const UpdateProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const tabs = ["General", "SEO", "Image", "Specifications"];
  const [activeTabIndex, setActiveTabIndex] = useState(0);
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
  const [category, setCategory] = useState([]);
  const [brand, setBrand] = useState([]);
  const [errors, setErrors] = useState({});
  const [selectedImages, setSelectedImages] = useState([]);
  const [addedImages, setAddedImages] = useState([]);
  const [editingImage, setEditingImage] = useState(null);
  const [addedSpecifications, setAddedSpecifications] = useState([]); // All specifications for the product
  const [editingSpec, setEditingSpec] = useState(null); // State for the specification being edited
  const [specInput, setSpecInput] = useState({ spe_key: "", spe_value: "" }); // State for new specification input

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await axiosInstant.get(`${API_URL}/getSubCategoriesByCategory`);
        setCategory(response.data);
      } catch (error) {
        toast.error("Error fetching categories!");
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategory();
  }, []);

  useEffect(() => {
    const fetchBrand = async () => {
      try {
        const response = await axiosInstant.get(`${API_URL}/getBrand`);
        setBrand(response.data);
      } catch (error) {
        toast.error("Error fetching Brand!");
        console.error("Error fetching Brand:", error);
      }
    };
    fetchBrand();
  }, []);

  const fetchProductDetails = async () => {
    try {
      const res = await axiosInstant.get(`${API_URL}/getProductById/${id}`);
      const data = res.data;
      const parseArrayField = (field) => {
        try {
          return Array.isArray(field) ? field : JSON.parse(field || "[]");
        } catch {
          return [];
        }
      };

      setFormData({
        p_title: data.p_title,
        p_short_desc: data.p_short_desc,
        p_long_desc: data.p_long_desc,
        p_thumbnail: data.p_thumbnail,
        p_brochure: data.p_brochure,
        p_category_id: data.p_category_id,
        p_brand_id: data.p_brand_id,
        suitable_key: data.suitable_key,
        suitable_value: data.suitable_value,
        oem_value: data.oem_value,
        oem_key: data.oem_key,
        meta_tag: parseArrayField(data.meta_tag),
        meta_keyword: parseArrayField(data.meta_keyword),
        meta_desc: data.meta_desc,
        canonical_url: data.canonical_url,
      });
    } catch (err) {
      toast.error("Failed to fetch product details!");
      console.error("Failed to fetch product:", err);
    }
  };

  const fetchProductImages = async () => {
    try {
      const res = await axiosInstant.get(`${API_URL}/getProductImageById/${id}`);
      const images = res.data.map((img, index) => ({
        id: img.id,
        file: null,
        image_url: `/upload/product/${img.p_image}`,
        image_title: img.image_title || "",
        image_height: img.image_height || "",
        image_width: img.image_width || "",
        image_alt_text: img.image_alt_text || "",
        saved: true,
        status: img.status || 0,
      }));
      setAddedImages(images);
    } catch (err) {
      toast.error("Failed to fetch product images!");
      console.error("Failed to fetch product images:", err);
    }
  };

  const fetchProductSpecifications = async () => {
    try {
      const res = await axiosInstant.get(`${API_URL}/getProductSpecificationById/${id}`);
      setAddedSpecifications(res.data.map((spec) => ({
        id: spec.id,
        spe_key: spec.spe_key,
        spe_value: spec.spe_value,
      })));
    } catch (err) {
      toast.error("Failed to fetch product specifications!");
      console.error("Failed to fetch specifications:", err);
    }
  };

  useEffect(() => {
    fetchProductDetails();
    fetchProductImages();
    fetchProductSpecifications();
  }, [id]);


  const validateTab = (tabIndex) => {
    let newErrors = {};

    if (tabIndex === 0) {
      if (!formData.p_title.trim())
        newErrors.p_title = "Product Title is required";
      else if (!formData.p_category_id)
        newErrors.p_category_id = "Category is required";
      else if (!formData.p_brand_id) newErrors.p_brand_id = "Brand is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleFileChange = (e) => {
    const { name } = e.target;
    setFormData((prev) => ({ ...prev, [name]: e.target.files[0] }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleEditorChange = (field, content) => {
    setFormData((prev) => ({ ...prev, [field]: content }));
    setErrors((prev) => ({ ...prev, [field]: null }));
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
    setErrors("");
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
  };

  const handleImageDataChange = (id, field, value) => {
    setSelectedImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, [field]: value } : img))
    );
  };

  const handleRemoveSelectedImage = (id) => {
    setSelectedImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleEditImage = async (imageId) => {
    try {
      const res = await axiosInstant.get(`${API_URL}/getProductImage/${imageId}`);
      const imageData = res.data;
      setEditingImage({
        id: imageData.id,
        file: null,
        image_url: `/upload/product/${imageData.p_image}`,
        image_title: imageData.image_title || "",
        image_height: imageData.image_height || "",
        image_width: imageData.image_width || "",
        image_alt_text: imageData.image_alt_text || "",
      });
    } catch (err) {
      toast.error("Error fetching image for editing!");
      console.error("Error fetching image for editing:", err);
    }
  };

  const handleEditImageChange = (field, value) => {
    setEditingImage((prev) => ({ ...prev, [field]: value }));
  };

  const handleEditFileChange = (e) => {
    const file = e.target.files[0];
    setEditingImage((prev) => ({
      ...prev,
      file: file,
      image_url: file ? URL.createObjectURL(file) : prev.image_url,
    }));
  };

  const handleDeleteImage = async (imageId) => {
    try {
      await axiosInstant.delete(`${API_URL}/deleteProductImage/${imageId}`);
      setAddedImages((prev) => prev.filter((img) => img.id !== imageId));
      toast.success("Image deleted successfully");
    } catch (err) {
      toast.error("Error deleting image:", err);
      console.error("Error deleting image:", err);
    }
  };

  const handleAddImagesSubmit = async (e) => {
    e.preventDefault();
    if (selectedImages.length === 0) {
      alert("Please select images first");
      return;
    }

    try {
      const savedImages = [];
      for (const image of selectedImages) {
        const imageData = new FormData();
        imageData.append("image_title", image.image_title);
        imageData.append("image_height", image.image_height);
        imageData.append("image_width", image.image_width);
        imageData.append("image_alt_text", image.image_alt_text);
        imageData.append("p_image", image.file);
        imageData.append("p_id", id);

        const res = await axiosInstant.post(`${API_URL}/addProductImage`, imageData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        const imageId = res.data.imageId || res.data.id || Date.now();
        savedImages.push({
          id: imageId,
          file: null,
          image_url: `/upload/product/${res.data.filename}`,
          image_title: image.image_title,
          image_height: image.image_height,
          image_width: image.image_width,
          image_alt_text: image.image_alt_text,
          saved: true,
          status: 0,
        });
      }

      setAddedImages((prev) => [...prev, ...savedImages]);
      setSelectedImages([]);
      toast.success("Images added successfully");
      await fetchProductImages();
    } catch (err) {
      toast.error("Error adding images:", err);
      console.error("Error adding images:", err);
    }
  };

  const handleSaveImagesSubmit = async (e) => {
    e.preventDefault();
    if (!editingImage) {
      alert("No image selected for editing");
      return;
    }

    try {
      const imageData = new FormData();
      imageData.append("image_title", editingImage.image_title);
      imageData.append("image_height", editingImage.image_height);
      imageData.append("image_width", editingImage.image_width);
      imageData.append("image_alt_text", editingImage.image_alt_text);
      if (editingImage.file) imageData.append("p_image", editingImage.file);

      const res = await axiosInstant.put(
        `${API_URL}/updateProductImage/${editingImage.id}`,
        imageData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setAddedImages((prev) =>
        prev.map((img) =>
          img.id === editingImage.id
            ? {
              ...img,
              image_url: editingImage.file ? `/upload/product/${res.data.filename}` : img.image_url,
              image_title: editingImage.image_title,
              image_height: editingImage.image_height,
              image_width: editingImage.image_width,
              image_alt_text: editingImage.image_alt_text,
            }
            : img
        )
      );

      setEditingImage(null);
      toast.success("Image updated successfully");
    } catch (err) {
      console.error("Error updating image:", err);
      toast.error("Error updating image: " + err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateTab(activeTabIndex)) {
      alert("Please fill all required fields.");
      return;
    }

    if (activeTabIndex === 0) {
      setActiveTabIndex(1);
      return;
    }

    if (activeTabIndex === 1) {
      try {
        const data = new FormData();
        data.append("p_title", formData.p_title);
        data.append("p_short_desc", formData.p_short_desc);
        data.append("p_long_desc", formData.p_long_desc);
        if (formData.p_thumbnail instanceof File) data.append("p_thumbnail", formData.p_thumbnail);
        else if (typeof formData.p_thumbnail === "string") data.append("p_thumbnail", formData.p_thumbnail);
        if (formData.p_brochure instanceof File) data.append("p_brochure", formData.p_brochure);
        else if (typeof formData.p_brochure === "string") data.append("p_brochure", formData.p_brochure);
        data.append("p_category_id", formData.p_category_id);
        data.append("p_brand_id", formData.p_brand_id);

        data.append("suitable_key", formData.suitable_key);
        data.append("suitable_value", formData.suitable_value);
        data.append("oem_value", formData.oem_value);
        data.append("oem_key", formData.oem_key);


        data.append("meta_tag", JSON.stringify(formData.meta_tag));
        data.append("meta_keyword", JSON.stringify(formData.meta_keyword));
        data.append("meta_desc", formData.meta_desc);
        data.append("canonical_url", formData.canonical_url);

        const res = await axiosInstant.put(`${API_URL}/updateProduct/${id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        toast.success(res.data.message);
        setActiveTabIndex(2);
      } catch (err) {
        console.error("Error updating product:", err);
        toast.error("Error updating product: " + err.message);
      }
    }
  };

  const handleTabClick = (index) => {
    if (index > activeTabIndex && !validateTab(activeTabIndex)) {
      alert("Please fill all required fields before proceeding.");
      return;
    }
    setActiveTabIndex(index);
  };

  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === 1 ? 0 : 1;
      await axiosInstant.put(`${API_URL}/updateProductImageStatus/${id}`, { status: newStatus });

      setAddedImages((prev) =>
        prev.map((img) => (img.id === id ? { ...img, status: newStatus } : img))
      );

      toast.success("Status updated successfully");
    } catch (error) {
      toast.error("Error toggling image status:", error);
      console.error("Error toggling image status:", error);
    }
  };

  // Specification Handlers
  const handleSpecInputChange = (e) => {
    const { name, value } = e.target;
    if (editingSpec) {
      setEditingSpec((prev) => ({ ...prev, [name]: value }));
    } else {
      setSpecInput((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleEditSpecification = async (specId) => {
    try {
      const res = await axiosInstant.get(`${API_URL}/getProductSpecification/${specId}`);
      setEditingSpec(res.data);
      setSpecInput({ spe_key: "", spe_value: "" }); // Clear input when editing
    } catch (err) {
      toast.error("Error fetching specification for editing!");
      console.error("Error fetching specification:", err);
    }
  };

  const handleSaveSpecification = async () => {
    if (!editingSpec || !editingSpec.spe_key.trim() || !editingSpec.spe_value.trim()) {
      toast.error("Both Specification Key and Value are required");
      return;
    }

    try {
      await axiosInstant.post(`${API_URL}/updateProductSpecification/${editingSpec.id}`, {
        spe_key: editingSpec.spe_key,
        spe_value: editingSpec.spe_value,
      });
      setAddedSpecifications((prev) =>
        prev.map((spec) =>
          spec.id === editingSpec.id ? { ...editingSpec } : spec
        )
      );
      setEditingSpec(null);
      setSpecInput({ spe_key: "", spe_value: "" }); // Clear input after saving
      toast.success("Specification updated successfully");
      await fetchProductSpecifications(); // Sync with server
    } catch (err) {
      toast.error("Error updating specification:", err);
      console.error("Error updating specification:", err);
    }
  };

  const handleAddSpecification = () => {
    if (!specInput.spe_key.trim() || !specInput.spe_value.trim()) {
      toast.error("Both Specification Key and Value are required");
      return;
    }
    const newSpec = {
      id: Date.now(), // Temporary ID
      spe_key: specInput.spe_key,
      spe_value: specInput.spe_value,
      p_id: id,
      isNew: true, // Flag to indicate unsaved specification
    };
    setAddedSpecifications((prev) => [...prev, newSpec]);
    setSpecInput({ spe_key: "", spe_value: "" });
  };

  const handleRemoveAddedSpecification = async (id) => {
    try {
      const specToRemove = addedSpecifications.find((spec) => spec.id === id);
      if (specToRemove && specToRemove.isNew) {
        // If it's a new (unsaved) specification, just remove it from state
        setAddedSpecifications((prev) => prev.filter((spec) => spec.id !== id));
        toast.success("Specification removed");
      } else {
        // If it's a saved specification, delete it from the server
        await axiosInstant.delete(`${API_URL}/deleteProductSpecification/${id}`);
        setAddedSpecifications((prev) => prev.filter((spec) => spec.id !== id));
        toast.success("Specification deleted successfully");
      }
    } catch (err) {
      toast.error("Error deleting specification:", err);
      console.error("Error deleting specification:", err);
    }
  };

  const handleSubmitSpecifications = async () => {
    try {
      for (const spec of addedSpecifications) {
        const data = {
          spe_key: spec.spe_key,
          spe_value: spec.spe_value,
          p_id: id,
        };
        if (spec.isNew) {
          // Post new specification
          const res = await axiosInstant.post(`${API_URL}/addProductSpecification`, data);
          spec.id = res.data.id; // Update with server-generated ID
          delete spec.isNew; // Remove the new flag after saving
        } else if (!spec.id.toString().startsWith("http") && !isNaN(spec.id)) {
          // Update existing specification
          await axiosInstant.post(`${API_URL}/updateProductSpecification/${spec.id}`, data);
        }
      }
      toast.success("Specifications updated successfully");
      navigate("/admin/product")
      await fetchProductSpecifications(); // Refresh to sync with server
    } catch (err) {
      toast.error("Error updating specifications:", err);
      console.error("Error updating specifications:", err);
    }
  };

  return (
    <div className="add_brand_container">
      <div className="add_brand_header">
        <h1 className="add_brand_title">Update Product</h1>
        <div className="breadcrumb">
          <Home size={16} className="breadcrumb_home" />
          <ChevronRight size={14} className="breadcrumb_separator" />
          <span className="breadcrumb_current">Update Product</span>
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
                  {errors.p_title && <p className="error_text">{errors.p_title}</p>}
                </div>
              </div>

              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Product Short Description
                  </label>
                  <Editor
                    apiKey={`${EDITOR_KEY}`}
                    value={formData.p_short_desc}
                    onEditorChange={(content) => handleEditorChange("p_short_desc", content)}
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
                    onEditorChange={(content) => handleEditorChange("p_long_desc", content)}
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
                      {formData.p_thumbnail instanceof File ? formData.p_thumbnail.name : "No file chosen"}
                    </span>
                  </div>
                  {formData.p_thumbnail && (
                    <div className="image_preview">
                      <img
                        src={
                          formData.p_thumbnail instanceof File
                            ? URL.createObjectURL(formData.p_thumbnail)
                            : `/upload/product/${formData.p_thumbnail}`
                        }
                        alt="Category"
                        style={{ maxWidth: "50px", display: "block", marginTop: "10px" }}
                      />
                    </div>
                  )}
                  {errors.p_thumbnail && <p className="error_text">{errors.p_thumbnail}</p>}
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
                      {formData.p_brochure instanceof File ? formData.p_brochure.name : "No file chosen"}
                    </span>
                  </div>
                  {formData.p_brochure && formData.p_brochure !== "null" ? (
                    <div className="image_preview">
                      <a
                        href={`/upload/product/${formData.p_brochure}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src={PDF}
                          alt="PDF"
                          className="pdf_icon"
                          style={{
                            width: '40px',
                            height: '40px',
                            objectFit: 'contain',
                            display: 'block'
                          }}
                        />
                      </a>
                    </div>
                  ) : " "}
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
                    {category.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.c_name}
                      </option>
                    ))}
                  </select>
                  {errors.p_category_id && <p className="error_text">{errors.p_category_id}</p>}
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
                  {errors.p_brand_id && <p className="error_text">{errors.p_brand_id}</p>}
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
                    onKeyDown={(e) => e.key === "Enter" && handleMetaInputChange(e)}
                    placeholder="Enter meta tag and press Enter"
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
                    onKeyDown={(e) => e.key === "Enter" && handleMetaInputChange(e)}
                    placeholder="Enter meta keyword and press Enter"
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
                        onClick={() => handleRemoveItem("meta_keyword", keyword)}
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
                className="btn_cancel"
                onClick={() => navigate("/admin/product")}
              >
                CANCEL
              </button>
            </div>
          )}
        </form>

        {activeTabIndex === 2 && (
          <div className="form_content" style={{ marginTop: "-7%" }}>
            <div className="product_images_section">
              <h2 className="images_section_title">Product Images</h2>
              <form onSubmit={handleAddImagesSubmit}>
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
                    <label htmlFor="multiple_images" className="file_upload_button">
                      Choose files
                    </label>
                    <span className="images_file_text">
                      {selectedImages.length > 0
                        ? `${selectedImages.length} files selected`
                        : "No files chosen"}
                    </span>
                  </div>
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
                            name={`image_title_${image.id}`}
                            value={image.image_title}
                            onChange={(e) =>
                              handleImageDataChange(image.id, "image_title", e.target.value)
                            }
                            placeholder="Image Title"
                            className="preview_input"
                            required
                          />
                        </div>
                        <div className="preview_col">
                          <input
                            type="text"
                            name={`image_width_${image.id}`}
                            value={image.image_width}
                            onChange={(e) =>
                              handleImageDataChange(image.id, "image_width", e.target.value)
                            }
                            placeholder="Width"
                            className="preview_input"
                            required
                          />
                        </div>
                        <div className="preview_col">
                          <input
                            type="text"
                            name={`image_height_${image.id}`}
                            value={image.image_height}
                            onChange={(e) =>
                              handleImageDataChange(image.id, "image_height", e.target.value)
                            }
                            placeholder="Height"
                            className="preview_input"
                            required
                          />
                        </div>
                        <div className="preview_col">
                          <input
                            type="text"
                            name={`image_alt_text_${image.id}`}
                            value={image.image_alt_text}
                            onChange={(e) =>
                              handleImageDataChange(image.id, "image_alt_text", e.target.value)
                            }
                            placeholder="Alternative Text"
                            className="preview_input"
                            required
                          />
                        </div>
                        <div className="preview_col">
                          <button
                            type="button"
                            onClick={() => handleRemoveSelectedImage(image.id)}
                            className="remove_image_btn"
                            title="Remove Image"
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
                      ADD IMAGES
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

              {editingImage && (
                <form onSubmit={handleSaveImagesSubmit}>
                  <div className="images_preview_section">
                    <h3>Edit Image</h3>
                    <div className="images_preview_row">
                      <div className="preview_col image_preview">
                        <img
                          src={editingImage.image_url}
                          alt="Preview"
                          className="preview_thumbnail"
                          style={{ width: "40px", height: "40px", objectFit: "contain", display: "block" }}
                        />
                      </div>
                      <div className="preview_col">
                        <input
                          type="text"
                          name="image_title"
                          value={editingImage.image_title}
                          onChange={(e) => handleEditImageChange("image_title", e.target.value)}
                          placeholder="Image Title"
                          className="preview_input"
                          required
                        />
                      </div>
                      <div className="preview_col">
                        <input
                          type="text"
                          name="image_width"
                          value={editingImage.image_width}
                          onChange={(e) => handleEditImageChange("image_width", e.target.value)}
                          placeholder="Width"
                          className="preview_input"
                          required
                        />
                      </div>
                      <div className="preview_col">
                        <input
                          type="text"
                          name="image_height"
                          value={editingImage.image_height}
                          onChange={(e) => handleEditImageChange("image_height", e.target.value)}
                          placeholder="Height"
                          className="preview_input"
                          required
                        />
                      </div>
                      <div className="preview_col">
                        <input
                          type="text"
                          name="image_alt_text"
                          value={editingImage.image_alt_text}
                          onChange={(e) => handleEditImageChange("image_alt_text", e.target.value)}
                          placeholder="Alternative Text"
                          className="preview_input"
                          required
                        />
                      </div>
                      <div className="preview_col">
                        <input
                          type="file"
                          name="p_image"
                          onChange={handleEditFileChange}
                          accept="image/*"
                          className="preview_input"
                        />
                      </div>
                    </div>
                    <div className="form_actions">
                      <button type="submit" className="btn_save">
                        SAVE CHANGES
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingImage(null)}
                        className="btn_cancel"
                      >
                        CANCEL
                      </button>
                    </div>
                  </div>
                </form>
              )}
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
                      <th>ACTION</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {addedImages.length > 0 ? (
                      addedImages.map((img, index) => (
                        <tr key={img.id || index}>
                          <td>{index + 1}</td>
                          <td>
                            <img src={img.image_url} alt={img.image_alt_text || ""} width="50" />
                          </td>
                          <td>{img.image_title}</td>
                          <td>{img.image_height}</td>
                          <td>{img.image_width}</td>
                          <td>{img.image_alt_text}</td>
                          <td className="brand_actions">
                            <button
                              className="action_btn edit_btn"
                              title="Edit"
                              type="button"
                              onClick={() => handleEditImage(img.id)}
                            >
                              <Edit size={16} />
                            </button>
                            <>
                              <DeleteModal
                                onDelete={() => handleDeleteImage(img.id)}
                                label={`Product Image "${img.image_title}"`}
                              />
                            </>
                          </td>
                          <td>
                            <label className="status_toggle">
                              <input
                                type="checkbox"
                                checked={img.status === 1}
                                onChange={() => handleStatusToggle(img.id, img.status)}
                              />
                              <span className="toggle_slider"></span>
                            </label>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" style={{ textAlign: "center", padding: "2rem" }}>
                          Data is not available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="form_actions">
                <button
                  type="button"
                  className="btn_cancel"
                  onClick={() => navigate("/admin/product")}
                >
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTabIndex === 3 && (
          <div className="form_content" style={{ marginTop: "-7%" }}>
            <div className="product_specifications_section">
              <h2 className="specifications_section_title">Product Specifications</h2>

              <div className="specifications_layout">
                <div className="specifications_input_container">
                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="specifications_input_section">
                      <div className="specification_input_row">
                        <div className="form_group">
                          <label className="form_label">
                            Specification Key <span className="required">*</span>
                          </label>
                          <input
                            type="text"
                            name="spe_key"
                            value={editingSpec ? editingSpec.spe_key : specInput.spe_key}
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
                            value={editingSpec ? editingSpec.spe_value : specInput.spe_value}
                            onChange={handleSpecInputChange}
                            placeholder="Enter Specification Value"
                            className="form_input"
                          />
                        </div>
                      </div>
                      <div className="form_actions">
                        {editingSpec ? (
                          <button
                            type="button"
                            onClick={handleSaveSpecification}
                            className="btn_save"
                          >
                            SAVE CHANGES
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleAddSpecification}
                            className="btn_save"
                          >
                            ADD SPECIFICATION
                          </button>
                        )}
                        {editingSpec && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSpec(null);
                              setSpecInput({ spe_key: "", spe_value: "" }); // Clear input on cancel
                            }}
                            className="btn_cancel"
                          >
                            CANCEL
                          </button>
                        )}
                      </div>
                    </div>
                  </form>
                </div>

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
                            <td className="brand_actions">
                              <button
                                onClick={() => handleEditSpecification(spec.id)}
                                className="action_btn edit_btn"
                                title="Edit Specification"
                              >
                                <Edit size={16} />
                              </button>
                              <>
                                <DeleteModal
                                  onDelete={() => handleRemoveAddedSpecification(spec.id)}
                                  label={`Product Key AND Value "${spec.spe_key} & ${spec.spe_value}"`}
                                />
                              </>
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

export default UpdateProduct;