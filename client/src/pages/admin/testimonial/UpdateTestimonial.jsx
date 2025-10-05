import React, { useState, useEffect } from "react";
import { Home, ChevronRight } from "lucide-react";
import "../../../assets/css/pages/admin/admin.css";
import { Editor } from "@tinymce/tinymce-react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstant from "../../../utils/axiosInstant";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL;
const EDITOR_KEY = import.meta.env.VITE_EDITOR_KEY;

const UpdateTestimonial = () => {
    const { id } = useParams();
    const [product, setProduct] = useState([]);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        testimonial_title: "",
        testimonial_desc: "",
        testimonial_image: null,
        product_id: "",
    });

    const validateForm = () => {
        const newErrors = {};
        if (!formData.testimonial_title.trim())
            newErrors.testimonial_title = "Testimonial title is required";
        if (!formData.product_id)
            newErrors.product_id = "Product is required";
        // Only require image if no existing image is present
        if (!formData.testimonial_image)
            newErrors.testimonial_image = "Testimonial image is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    useEffect(() => {
        fetchTestimonialById(id);
        fetchProducts();
    }, [id]);

    const fetchProducts = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getProduct`);
            setProduct(response.data);
        } catch (error) {
            console.error("Error fetching products:", error);
            toast.error("Failed to fetch products.");
        }
    };

    const fetchTestimonialById = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getTestimonialById/${id}`);
            const testimonial = response.data; // Assuming backend returns a single object
            setFormData({
                testimonial_title: testimonial.testimonial_title || "",
                testimonial_desc: testimonial.testimonial_desc || "",
                testimonial_image: testimonial.testimonial_image || null, // New file will be set via input
                product_id: testimonial.product_id || "",
            });
        } catch (error) {
            console.error("Error fetching testimonial:", error);
            toast.error("Failed to fetch testimonial.");
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleFileChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            testimonial_image: e.target.files[0],
        }));
        setErrors((prev) => ({ ...prev, testimonial_image: "" }));
    };

    const handleEditorChange = (content) => {
        setFormData((prev) => ({
            ...prev,
            testimonial_desc: content,
        }));
        setErrors((prev) => ({ ...prev, testimonial_desc: "" }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            toast.error("Please fill all required fields.");
            return;
        }

        try {
            const data = new FormData();
            data.append("testimonial_title", formData.testimonial_title);
            data.append("testimonial_desc", formData.testimonial_desc);
            if (formData.testimonial_image instanceof File) {
                data.append("testimonial_image", formData.testimonial_image);
            }
            data.append("product_id", formData.product_id);

            const res = await axiosInstant.put(`${API_URL}/updateTestimonial/${id}`, data, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            toast.success(res.data.message || "Testimonial updated successfully!");
            setFormData({
                testimonial_title: "",
                testimonial_desc: "",
                testimonial_image: null,
                product_id: "",
            });
            setErrors({});
            navigate("/admin/testimonial");
        } catch (err) {
            console.error("Error updating testimonial:", err);
            toast.error(err.response?.data?.error || "Failed to update testimonial.");
        }
    };

    return (
        <div className="add_brand_container">
            <div className="add_brand_header">
                <h1 className="add_brand_title">Update Testimonial</h1>
                <div className="breadcrumb">
                    <Home size={16} className="breadcrumb_home" />
                    <ChevronRight size={14} className="breadcrumb_separator" />
                    <span className="breadcrumb_current">Update Testimonial</span>
                </div>
            </div>

            <div className="form_container">
                <form onSubmit={handleSubmit} className="form_content">
                    <div className="form_row">
                        <div className="form_group full_width">
                            <label className="form_label">Title <span className="required">*</span></label>
                            <input
                                type="text"
                                name="testimonial_title"
                                value={formData.testimonial_title}
                                onChange={handleInputChange}
                                placeholder="Enter Testimonial Title"
                                className="form_input"
                            />
                            {errors.testimonial_title && <p className="error_text">{errors.testimonial_title}</p>}
                        </div>
                    </div>

                    <div className="form_row">
                        <div className="form_group full_width">
                            <label className="form_label">Description</label>
                            <Editor
                                apiKey={EDITOR_KEY}
                                value={formData.testimonial_desc}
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
                            <label className="form_label">Select Product <span className="required">*</span></label>
                            <select
                                name="product_id"
                                className="form_select"
                                value={formData.product_id}
                                onChange={handleInputChange}
                            >
                                <option value="" disabled>Choose Product</option>
                                {product.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.p_title}
                                    </option>
                                ))}
                            </select>
                            {errors.product_id && <p className="error_text">{errors.product_id}</p>}
                        </div>
                    </div>

                    <div className="form_row">
                        <div className="form_group full_width">
                            <label className="form_label">Image <span className="required">*</span></label>
                            <div className="file_upload_container">
                                <input
                                    type="file"
                                    id="testimonial_image"
                                    onChange={handleFileChange}
                                    accept="image/*"
                                    className="file_upload_input"
                                />
                                <label htmlFor="testimonial_image" className="file_upload_button">
                                    Choose File
                                </label>
                         
                                <span className="file_upload_text">
                                    {formData.testimonial_image
                                        ? formData.testimonial_image.name
                                        : "No file chosen"}
                                </span>



                            </div>
                            {formData.testimonial_image && (
                                <div className="image_preview">
                                    <img
                                        src={
                                            formData.testimonial_image instanceof File
                                                ? URL.createObjectURL(formData.testimonial_image)
                                                : `/upload/testimonial/${formData.testimonial_image}`
                                        }
                                        alt="Testimonial"
                                        style={{
                                            maxWidth: "100px",
                                            display: "block",
                                            marginTop: "10px",
                                        }}
                                    />
                                </div>
                            )}
                            {errors.testimonial_image && <p className="error_text">{errors.testimonial_image}</p>}
                        </div>
                    </div>

                    <div className="form_actions">
                        <button type="submit" className="btn_save">SUBMIT</button>
                        <button type="button" className="btn_cancel" onClick={() => navigate("/admin/testimonial")}>CANCEL</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateTestimonial;
