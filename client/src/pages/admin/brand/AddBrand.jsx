import React, { useState } from "react";
import { Home, ChevronRight } from "lucide-react";
import "../../../assets/css/pages/admin/admin.css";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstant from "../../../utils/axiosInstant";

const API_URL = import.meta.env.VITE_API_URL;

const AddBrand = () => {
  const navigate = useNavigate();
  const tabs = ["General", "SEO"];
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  // State to manage form data 
  const [formData, setFormData] = useState({
    b_name: "",
    b_sort: 0,
    b_image: null,
    meta_tag: [],
    meta_keyword: [],
    meta_desc: "",
    canonical_url: "",
  });

  const [errors, setErrors] = useState({});

  // Function to validate the current tab's form data
  const validateTab = (tabIndex) => {
    let newErrors = {};
    if (tabIndex === 0) {
      if (!formData.b_name.trim()) newErrors.b_name = "Brand Title is required";
      else if (!formData.b_image) newErrors.b_image = "Brand Image is required";
    }
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Function to handle input changes for meta_tag and meta_keyword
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

  // Function to handle removing items from meta_tag or meta_keyword
  const handleRemoveItem = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: prevData[name].filter((item) => item !== value),
    }));
  };

  // Function to handle input changes for other fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors("");
  };

  // Function to handle file input changes
  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      b_image: e.target.files[0],
    }));
    setErrors("");
  };

  // Function to handle form submission
  const handleFormSubmit = async (e) => {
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
      data.append("b_name", formData.b_name);
      data.append("b_sort", formData.b_sort);
      data.append("b_image", formData.b_image);
      data.append("meta_tag", JSON.stringify(formData.meta_tag));
      data.append("meta_keyword", JSON.stringify(formData.meta_keyword));
      data.append("meta_desc", formData.meta_desc);
      data.append("canonical_url", formData.canonical_url);

      await axiosInstant.post(`${API_URL}/addBrand`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setFormData({
        b_name: "",
        b_image: null,
        meta_tag: [],
        meta_keyword: [],
        meta_desc: "",
        canonical_url: "",
      });
      navigate("/admin/brand");
      toast.success("Brand added successfully!");
      setErrors({});
    } catch (err) {
      toast.error("Error adding brand!");
      console.error("Error adding brand:", err);
    }
  };

  // Function to handle tab click
  const handleTabClick = (index) => {
    // Validate the current tab before switching`
    if (index > activeTabIndex) {
      if (!validateTab(activeTabIndex)) {
        toast.error("Please fill all required fields before proceeding.");
        return;
      }
    }
    setActiveTabIndex(index);
  };

  return (
    <div className="add_brand_container">
      <div className="add_brand_header">
        <h1 className="add_brand_title">Add Brand</h1>
        <div className="breadcrumb">
          <Home size={16} className="breadcrumb_home" />
          <ChevronRight size={14} className="breadcrumb_separator" />
          <span className="breadcrumb_current">Add Brand</span>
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

        <form className="form_content" onSubmit={handleFormSubmit} method="post">
          {/*general tab*/}
          {activeTabIndex === 0 && (
            <div>

              <div className="form_row">
                <div className="form_group">
                  <label className="form_label">
                    Brand Title <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="b_name"
                    value={formData.b_name}
                    className="form_input"
                    placeholder="Enter Brand Title"
                    onChange={handleInputChange}
                  />

                  {errors.b_name && (
                    <p className="error_text ">{errors.b_name}</p>
                  )}
                </div>

                <div className="form_group">
                  <label className="form_label">
                    Brand Sort
                  </label>
                  <input
                    type="text"
                    name="b_sort"
                    value={formData.b_sort}
                    className="form_input"
                    placeholder="Enter Sort Number"
                    onChange={handleInputChange}
                  />


                </div>
              </div>


              <div className="form_row">
                <div className="form_group">
                  <label className="form_label">
                    Brand Image <span className="required">*</span>
                  </label>
                  <div className="file_upload_container">
                    <input
                      type="file"
                      id="b_image"
                      className="file_upload_input"
                      onChange={handleFileChange}
                      accept="image/*"
                    />
                    <label htmlFor="b_image" className="file_upload_button">
                      Choose File
                    </label>
                    <span className="file_upload_text">
                      {formData.b_image
                        ? formData.b_image.name
                        : "No file chosen"}
                    </span>
                  </div>

                  {formData.b_image && (
                    <div className="image_preview">
                      <img
                        src={URL.createObjectURL(formData.b_image)}
                        alt="Selected category"
                        style={{
                          maxWidth: "50px",
                          display: "block",
                          marginTop: "10px",
                        }}
                      />
                    </div>
                  )}
                  {errors.b_image && (
                    <p className="error_text">{errors.b_image}</p>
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
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleMetaInputChange(e)
                    }
                    placeholder="Enter meta tag"
                    className="form_input"
                  />
                </div>
              </div>

              {/* Display added Meta Tags */}
              <div className="selected_items">
                <ul>
                  {formData.meta_tag.map((tag, index) => (
                    <li key={index}>
                      <div>{tag}</div>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem("meta_tag", tag)}
                        aria-label={`Remove ${tag}`}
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
                      e.key === "Enter" && handleMetaInputChange(e)
                    }
                    placeholder="Enter meta keyword"
                    className="form_input"
                  />
                </div>
              </div>

              {/* Display added Meta Keywords */}
              <div className="selected_items">
                <ul>
                  {formData.meta_keyword.map((keyword, index) => (
                    <li key={index}>
                      <div>{keyword}</div>
                      <button
                        type="button"
                        onClick={() =>
                          handleRemoveItem("meta_keyword", keyword)
                        }
                        aria-label={`Remove ${keyword}`}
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

            <Link
              to="/admin/brand">
              <button
                type="button"
                className="btn_cancel"
              >
                CANCEL
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBrand;
