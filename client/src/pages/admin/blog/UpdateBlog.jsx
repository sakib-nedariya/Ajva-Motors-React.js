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

const UpdateBlog = () => {
    const tabs = ["General", "SEO"];
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const today = new Date().toISOString().split("T")[0];
    const [blogCategory, setBlogCategory] = useState([])
    const { id } = useParams()

    // Initial form data state
    const [formData, setFormData] = useState({
        blog_title: "",
        blog_thumbnail: null,
        blog_desc: "",
        meta_tag: [],
        meta_keyword: [],
        meta_desc: "",
        canonical_url: "",
        updated_date: "",
        blog_cat_id: ""
    });
    console.log(formData)
    const fetchBlogCategory = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getALLBlogCategory`);
            setBlogCategory(response.data);
        } catch (error) {
            toast.error("Error fetching Blog!");
            console.error('Error fetching Blog:', error);
        }
    };

    useEffect(() => {
        fetchBlogById(id);
        fetchBlogCategory();
    }, [id]);

    const fetchBlogById = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getBlogById/${id}`);
            const data = response.data;
            console.log(data)

            const parseArrayField = (field) => {
                try {
                    return JSON.parse(field || "[]");
                } catch {
                    return [];
                }
            };

            setFormData({
                blog_title: data.blog_title,
                blog_thumbnail: data.blog_thumbnail,
                blog_desc: data.blog_desc,
                meta_tag: parseArrayField(data.meta_tag),
                meta_keyword: parseArrayField(data.meta_keyword),
                meta_desc: data.meta_desc,
                canonical_url: data.canonical_url,
                updated_date: data.updated_date || today,
                blog_cat_id: data.blog_cat_id,
            });
        } catch (error) {
            console.error("Error fetching Blog:", error.response || error);
            toast.error("Failed to fetch Blog data. Please try again.");
        }
    };
    // Function to validate the current tab's form data
    const validateTab = (tabIndex) => {
        let newErrors = {};

        if (tabIndex === 0) {
            if (!formData.blog_title.trim()) {
                newErrors.blog_title = "Blog Title is required";
            }
            if (!formData.blog_thumbnail) {
                newErrors.blog_thumbnail = "Blog Thumbnail is required";
            }
            if (!formData.blog_cat_id) {
                newErrors.blog_cat_id = "Category is required";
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
        setFormData((prev) => ({
            ...prev,
            blog_thumbnail: e.target.files[0],
        }));
        setErrors("");
    };

    // Handle editor content changes
    const handleEditorChange = (content) => {
        setFormData((prev) => ({
            ...prev,
            blog_desc: content,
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
            data.append("blog_title", formData.blog_title);
            data.append("blog_thumbnail", formData.blog_thumbnail);
            data.append("blog_desc", formData.blog_desc);
            data.append("meta_tag", JSON.stringify(formData.meta_tag));
            data.append("meta_keyword", JSON.stringify(formData.meta_keyword));
            data.append("meta_desc", formData.meta_desc);
            data.append("canonical_url", formData.canonical_url);
            data.append("updated_date", today);
            data.append("blog_cat_id", formData.blog_cat_id);

            const res = await axiosInstant.put(`${API_URL}/updateBlog/${id}`, data, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            toast.success(res.data.message || "Blog Updated successfully!");
            setFormData({
                blog_title: "",
                blog_thumbnail: null,
                blog_desc: "",
                meta_tag: [],
                meta_keyword: [],
                meta_desc: "",
                canonical_url: "",
                published_date: today,
                blog_cat_id: ""
            });
            setErrors({});
            navigate("/admin/blog");
        } catch (err) {
            console.error("Error adding Blog:", err);
            toast.error(err.response?.data?.error || "Error adding Blog. Please try again.");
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
                <h1 className="add_brand_title">Add Blog Category</h1>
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
                                        Blog Title <span className="required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="blog_title"
                                        value={formData.blog_title}
                                        onChange={handleInputChange}
                                        placeholder="Enter Category Name"
                                        className="form_input"
                                    />
                                    {errors.blog_title && (
                                        <p className="error_text">{errors.blog_title}</p>
                                    )}
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Blog Description
                                    </label>
                                    <Editor
                                        apiKey={`${EDITOR_KEY}`}
                                        value={formData.blog_desc}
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
                                        Blog Thumbnail <span className="required">*</span>
                                    </label>
                                    <div className="file_upload_container">
                                        <input
                                            type="file"
                                            name="blog_thumbnail"
                                            id="thumbnail"
                                            className="file_upload_input"
                                            onChange={handleFileChange}
                                            accept="image/*"
                                        />
                                        <label htmlFor="thumbnail" className="file_upload_button">
                                            Choose file
                                        </label>
                                        <span className="file_upload_text">
                                            {formData.blog_thumbnail
                                                ? formData.blog_thumbnail.name
                                                : "No file chosen"}
                                        </span>
                                    </div>

                                    {formData.blog_thumbnail && (
                                        <div className="image_preview">
                                            <img
                                                src={formData.blog_thumbnail instanceof File
                                                    ? URL.createObjectURL(formData.blog_thumbnail)
                                                    : `/upload/blog/${formData.blog_thumbnail}`}
                                                alt="Selected Image"
                                                style={{
                                                    maxWidth: "50px",
                                                    display: "block",
                                                    marginTop: "10px",
                                                }}
                                            />
                                        </div>
                                    )}
                                    {errors.blog_thumbnail && (
                                        <p className="error_text">{errors.blog_thumbnail}</p>
                                    )}
                                </div>

                                <div className="form_group">
                                    <label className="form_label">
                                        Choose Category <span className="required">*</span>
                                    </label>
                                    <select
                                        name="blog_cat_id"
                                        value={formData.blog_cat_id}
                                        onChange={handleInputChange}
                                        className="form_select"
                                    >
                                        <option value="">Choose Category</option>
                                        {blogCategory.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.cat_title}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.blog_cat_id && (
                                        <p className="error_text">{errors.blog_cat_id}</p>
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

export default UpdateBlog;