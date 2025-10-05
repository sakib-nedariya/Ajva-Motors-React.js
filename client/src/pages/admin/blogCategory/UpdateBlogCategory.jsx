import React, { useState } from "react";
import { Home, ChevronRight, X } from "lucide-react";
import "../../../assets/css/pages/admin/admin.css";
import { Editor } from "@tinymce/tinymce-react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstant from "../../../utils/axiosInstant";
import { toast } from "react-toastify";
import { useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;
const EDITOR_KEY = import.meta.env.VITE_EDITOR_KEY

const UpdateBlogCategory = () => {
    const tabs = ["General", "SEO"];
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const { id } = useParams()

    // Initial form data state
    const [formData, setFormData] = useState({
        cat_title: "",
        cat_desc: "",
        cat_image: null,
        cat_icon: null,
        meta_tag: [],
        meta_keyword: [],
        meta_desc: "",
        canonical_url: "",
    });

    // Fetch category data for editing
    useEffect(() => {
        fetchBlogCategory();
    }, [id]);

    const fetchBlogCategory = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getBlogCategoryById/${id}`);
            const data = response.data;

            const parseArrayField = (field) => {
                try {
                    return JSON.parse(field || "[]");
                } catch {
                    return [];
                }
            };

            setFormData({
                cat_title: data.cat_title,
                cat_desc: data.cat_desc,
                cat_image: data.cat_image,
                cat_icon: data.cat_icon, // Store existing server image
                meta_tag: parseArrayField(data.meta_tag),
                meta_keyword: parseArrayField(data.meta_keyword),
                meta_desc: data.meta_desc,
                canonical_url: data.canonical_url,
            });
        } catch (error) {
            console.error("Error fetching Blog Category:", error.response || error);
            toast.error("Failed to fetch Blog Category data. Please try again.");
        }
    };


    // Function to validate the current tab's form data
    const validateTab = (tabIndex) => {
        let newErrors = {};

        if (tabIndex === 0) {
            if (!formData.cat_title.trim()) {
                newErrors.cat_title = "Category Title is required";
            }
            if (!formData.cat_image) {
                newErrors.cat_image = "Category Image is required";
            }
            if (!formData.cat_icon) {
                newErrors.cat_icon = "Category Icon is required";
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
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
        setErrors((prev) => ({ ...prev, [name]: "" }));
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
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    // Handle file input changes
    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (files && files[0]) {
            setFormData((prev) => ({
                ...prev,
                [name]: files[0],
            }));
            setErrors("");
        }
    };

    // Handle editor content changes
    const handleEditorChange = (content) => {
        setFormData((prev) => ({
            ...prev,
            cat_desc: content,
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
            data.append("cat_title", formData.cat_title);
            data.append("cat_desc", formData.cat_desc);
            data.append("cat_image", formData.cat_image);
            data.append("cat_icon", formData.cat_icon);
            data.append("meta_tag", JSON.stringify(formData.meta_tag));
            data.append("meta_keyword", JSON.stringify(formData.meta_keyword));
            data.append("meta_desc", formData.meta_desc);
            data.append("canonical_url", formData.canonical_url);

            const res = await axiosInstant.put(`${API_URL}/UpdateBlogCategory/${id}`, data, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            toast.success(res.data.message || "BlogCategory Updated successfully!");
            setFormData({
                cat_title: "",
                cat_desc: "",
                cat_image: null,
                cat_icon: null,
                meta_tag: [],
                meta_keyword: [],
                meta_desc: "",
                canonical_url: "",
            });
            setErrors({});
            navigate("/admin/blog-category");
        } catch (err) {
            console.error("Error adding Category:", err);
            toast.error(err.response?.data?.error || "Error adding Blog Category. Please try again.");
        }
    };

    const handleTabClick = (index) => {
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
                <h1 className="add_brand_title">Update Blog Category</h1>
                <div className="breadcrumb">
                    <Home size={16} className="breadcrumb_home" />
                    <ChevronRight size={14} className="breadcrumb_separator" />
                    <span className="breadcrumb_current">Add Blog Category</span>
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
                    {/* General tab */}
                    {activeTabIndex === 0 && (
                        <div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Category Title <span className="required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="cat_title"
                                        value={formData.cat_title}
                                        onChange={handleInputChange}
                                        placeholder="Enter Category Name"
                                        className="form_input"
                                    />
                                    {errors.cat_title && (
                                        <p className="error_text">{errors.cat_title}</p>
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
                                        value={formData.cat_desc}
                                        onEditorChange={handleEditorChange}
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
                                        Category Image <span className="required">*</span>
                                    </label>
                                    <div className="file_upload_container">
                                        <input
                                            type="file"
                                            id="cat_image"
                                            name="cat_image"
                                            className="file_upload_input"
                                            onChange={handleFileChange}
                                            accept="image/*"
                                        />
                                        <label htmlFor="cat_image" className="file_upload_button">
                                            Choose File
                                        </label>
                                        <span className="file_upload_text">
                                            {formData.cat_image ? formData.cat_image.name : "No file chosen"}
                                        </span>
                                    </div>

                                    {formData.cat_image && (
                                        <div className="image_preview">
                                            <img
                                                src={
                                                    formData.cat_image instanceof File
                                                        ? URL.createObjectURL(formData.cat_image)
                                                        : `/upload/blogCategory/${formData.cat_image}`
                                                }
                                                alt="Selected category image"
                                                style={{
                                                    maxWidth: "50px",
                                                    display: "block",
                                                    marginTop: "10px",
                                                }}
                                            />
                                        </div>
                                    )}

                                    {errors.cat_image && (
                                        <p className="error_text">{errors.cat_image}</p>
                                    )}
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group">
                                    <label className="form_label">
                                        Category Icon <span className="required">*</span>
                                    </label>
                                    <div className="file_upload_container">
                                        <input
                                            type="file"
                                            id="cat_icon"
                                            name="cat_icon"
                                            className="file_upload_input"
                                            onChange={handleFileChange}
                                            accept="image/*"
                                        />
                                        <label htmlFor="cat_icon" className="file_upload_button">
                                            Choose File
                                        </label>
                                        <span className="file_upload_text">
                                            {formData.cat_icon ? formData.cat_icon.name : "No file chosen"}
                                        </span>
                                    </div>

                                    {formData.cat_icon && (
                                        <div className="image_preview">
                                            <img
                                                src={formData.cat_icon instanceof File
                                                    ? URL.createObjectURL(formData.cat_icon)
                                                    : `/upload/blogCategory/${formData.cat_icon}`}
                                                alt="Selected category icon"
                                                style={{
                                                    maxWidth: "50px",
                                                    display: "block",
                                                    marginTop: "10px",
                                                }}
                                            />

                                        </div>
                                    )}
                                    {errors.cat_icon && (
                                        <p className="error_text">{errors.cat_icon}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* SEO tab */}
                    {activeTabIndex === 1 && (
                        <div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">Meta Tag</label>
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
                                    <label className="form_label">Meta Keyword</label>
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
                                    <label className="form_label">Meta Description</label>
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
                                    <label className="form_label">Canonical URL</label>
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
                            onClick={() => navigate("/admin/blog-category")}
                        >
                            CANCEL
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateBlogCategory;