import React, { useState, useEffect } from "react";
import { Home, ChevronRight, X } from "lucide-react";
import "../../../assets/css/pages/admin/admin.css";
import { Editor } from "@tinymce/tinymce-react";
import { useNavigate } from "react-router-dom";
import axiosInstant from "../../../utils/axiosInstant";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL;
const EDITOR_KEY = import.meta.env.VITE_EDITOR_KEY

const AddCategory = () => {
  const tabs = ["General", "SEO"];
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [subCategories, setSubCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Initial form data state
  const [formData, setFormData] = useState({
    c_name: "",
    c_title: "",
    c_desc: "",
    c_image: null,
    c_sub_category: "",
    meta_tag: [],
    meta_keyword: [],
    meta_desc: "",
    canonical_url: "",
    brand_id: "",
  });

  // Function to validate the current tab's form data
  const validateTab = (tabIndex) => {
    let newErrors = {};

    if (tabIndex === 0) {
      if (!formData.c_name.trim())
        newErrors.c_name = "Category Name is required";
      else if (!formData.c_title.trim())
        newErrors.c_title = "Category Title is required";
      else if (!formData.c_sub_category)
        newErrors.c_sub_category = "sub category is required";
      else if (!formData.brand_id)
        newErrors.brand_id = "Brand is required";
      else if (!formData.c_image)
        newErrors.c_image = "Category Image is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    fetchSubCategories();
    fetchBrands();

  }, []);

  // Fetch subcategories from the server
  const fetchSubCategories = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getSubCategoryAndBrandByZero/${0}`);
      setSubCategories(response.data);
    } catch (error) {
      console.error("Error fetching subcategories:", error.response || error);
      toast.error("Failed to fetch subcategories. Please try again.");
    }
  };

  // Fetch brands from the server
  const fetchBrands = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getBrand`);
      setBrands(response.data);
    } catch (error) {
      console.error("Error fetching brands:", error.response || error);
      toast.error("Failed to fetch brands. Please try again.");
    }
  };

  // Handle adding meta tags and keywords
  const handleMetaInputChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    if (value && !formData[name].includes(value)) {
      setFormData((prevData) => ({
        ...prevData,
        [name]: [...prevData[name], value],
      }));
    }
    e.target.value = "";
    setErrors("")
  };

  // Handle removing meta tags and keywords
  const handleRemoveItem = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: prevData[name].filter((item) => item !== value),
    }));
  };

  // Handle input changes for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors("");
  };

  // Handle file input changes
  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      c_image: e.target.files[0],
    }));
    setErrors("");
  };

  // Handle editor content changes
  const handleEditorChange = (content) => {
    setFormData((prev) => ({
      ...prev,
      c_desc: content,
    }));
    setErrors("");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateTab(activeTabIndex)) {
      toast.error("Please fill all required fields.");
      return;
    }

    // If the current tab is not the last one, move to the next tab
    if (activeTabIndex < tabs.length - 1) {
      setActiveTabIndex(activeTabIndex + 1);
      return;
    }

    try {
      const data = new FormData();
      data.append("c_name", formData.c_name);
      data.append("c_title", formData.c_title);
      data.append("c_desc", formData.c_desc);
      data.append("c_sub_category", formData.c_sub_category || "null");
      data.append("c_image", formData.c_image);
      data.append("meta_tag", JSON.stringify(formData.meta_tag));
      data.append("meta_keyword", JSON.stringify(formData.meta_keyword));
      data.append("meta_desc", formData.meta_desc);
      data.append("canonical_url", formData.canonical_url);
      if (formData.brand_id) data.append("brand_id", formData.brand_id);

      const res = await axiosInstant.post(`${API_URL}/addCategory`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success(res.data.message || "Category added successfully!");
      setFormData({
        c_name: "",
        c_title: "",
        c_desc: "",
        c_image: null,
        c_sub_category: "",
        meta_tag: [],
        meta_keyword: [],
        meta_desc: "",
        canonical_url: "",
        brand_id: "",
      });
      setErrors({});
      navigate("/admin/product-category");
    } catch (err) {
      console.error("Error adding Category:", err);
      toast.error(err.response?.data?.error || "Error adding Category. Please try again.");
    }
  };

  const handleTabClick = (index) => {
    if (index > activeTabIndex) {
      if (!validateTab(activeTabIndex)) {
        toast.error("Please fill all required fields before proceeding.");
        return
      };
    }
    setActiveTabIndex(index);
  };

  return (
    <div className="add_brand_container">
      <div className="add_brand_header">
        <h1 className="add_brand_title">Add Category</h1>
        <div className="breadcrumb">
          <Home size={16} className="breadcrumb_home" />
          <ChevronRight size={14} className="breadcrumb_separator" />
          <span className="breadcrumb_current">Add Category</span>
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
          {/*general tab*/}
          {activeTabIndex === 0 && (
            <div>
              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Category Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="c_name"
                    value={formData.c_name}
                    onChange={handleInputChange}
                    placeholder="Enter Category Name"
                    className="form_input"
                  />
                  {errors.c_name && (
                    <p className="error_text">{errors.c_name}</p>
                  )}
                </div>
              </div>
              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Category Title <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="c_title"
                    value={formData.c_title}
                    onChange={handleInputChange}
                    placeholder="Enter Category Title"
                    className="form_input"
                  />
                  {errors.c_title && (
                    <p className="error_text">{errors.c_title}</p>
                  )}
                </div>
              </div>
              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">
                    Category Description
                  </label>
                  <Editor
                    apiKey={`${EDITOR_KEY}`}
                    value={formData.c_desc}
                    onEditorChange={handleEditorChange}
                    init={{
                      plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount',
                      toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
                    }}
                  />
                </div>
              </div>

              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">Choose Sub Category / Parents <span className="required">*</span></label>
                  <select
                    className="form_select"
                    name="c_sub_category"
                    value={formData.c_sub_category}
                    onChange={handleInputChange}
                  >
                    <option value="" disabled >Choose Sub Category</option>

                    <option value={0}>
                      Null
                    </option>
                    {subCategories.map((subCat) => (
                      <option key={subCat.id} value={subCat.id}>
                        {subCat.c_name}
                      </option>
                    ))}
                  </select>
                  {errors.c_sub_category && (
                    <p className="error_text">{errors.c_sub_category}</p>
                  )}

                </div>
              </div>

              <div className="form_row">
                <div className="form_group full_width">
                  <label className="form_label">Choose Brand / Parents <span className="required">*</span></label>
                  <select
                    className="form_select"
                    name="brand_id"
                    value={formData.brand_id}
                    onChange={handleInputChange}
                  >
                    <option value="" disabled>Choose Brand</option>

                    <option value={0}>
                      Null
                    </option>

                    {brands.map((brand) => (
                      <option key={brand.id} value={brand.id}>
                        {brand.b_name}
                      </option>
                    ))}
                  </select>
                  {errors.brand_id && (
                    <p className="error_text">{errors.brand_id}</p>
                  )}
                </div>
              </div>

              <div className="form_row">
                <div className="form_group">
                  <label className="form_label">
                    Category Image <span className="required">*</span>
                  </label>
                  <div className="file_upload_container">
                    <input
                      type="file"
                      id="c_image"
                      className="file_upload_input"
                      onChange={handleFileChange}
                      accept="image/*"
                    />
                    <label htmlFor="c_image" className="file_upload_button">
                      Choose File
                    </label>
                    <span className="file_upload_text">
                      {formData.c_image ? formData.c_image.name : "No file chosen"}
                    </span>
                  </div>

                  {formData.c_image && (
                    <div className="image_preview">
                      <img
                        src={URL.createObjectURL(formData.c_image)}
                        alt="Selected category"
                        style={{
                          maxWidth: "50px",
                          display: "block",
                          marginTop: "10px",
                        }}
                      />
                    </div>
                  )}
                  {errors.c_image && (
                    <p className="error_text">{errors.c_image}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/*SEO tab*/}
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
                    placeholder="Enter meta tag"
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
                    placeholder="Enter meta keyword"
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

          <div className="form_actions">
            <button type="submit" className="btn_save">
              {activeTabIndex === tabs.length - 1 ? "SUBMIT" : "SAVE"}
            </button>
            <button
              type="button"
              className="btn_cancel"
              onClick={() => navigate("/admin/product-category")}
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategory;