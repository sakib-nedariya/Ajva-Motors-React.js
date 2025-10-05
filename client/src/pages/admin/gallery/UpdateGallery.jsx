import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const UpdateGallery = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // State to hold form data
  const [formData, setFormData] = useState({
    gallery_title: '',
    gallery_image: null,
    gallery_cat_id: '',
  });
  const [galleryCategories, setGalleryCategories] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchGalleryById(id);
    fetchGalleryCategories();
  }, [id]);

  // Fetch gallery categories
  const fetchGalleryCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/getGalleryCategory`);
      setGalleryCategories(response.data);
    } catch (error) {
      console.error('Error fetching gallery categories:', error);
      alert('Error fetching gallery categories.');
    }
  };

  // Fetch gallery data by ID
  const fetchGalleryById = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/getGalleryImageById/${id}`);
      setFormData(response.data[0]);
    } catch (error) {
      console.error('Error fetching gallery:', error);
      alert('Error fetching gallery.');
    }
  };

  // Validate form data
  const validateForm = () => {
    const newErrors = {};
    if (!formData.gallery_title.trim()) newErrors.gallery_title = 'Gallery Title is required';
    if (!formData.gallery_image) newErrors.gallery_image = 'Gallery Image is required';
    if (!formData.gallery_cat_id) newErrors.gallery_cat_id = 'Category is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle text input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // Handle file input changes
  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, gallery_image: e.target.files[0] }));
    setErrors((prev) => ({ ...prev, gallery_image: '' }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      alert('Please fill all required fields.');
      return;
    }

    try {
      const data = new FormData();
      data.append('gallery_title', formData.gallery_title);
      data.append('gallery_image', formData.gallery_image);
      data.append('gallery_cat_id', formData.gallery_cat_id);

      await axios.put(`${API_URL}/updateGalleryImage/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Gallery updated successfully!');
      navigate('/admin/gallery');
    } catch (error) {
      console.error('Error updating gallery:', error);
      alert('Error updating gallery.');
    }
  };

  return (
    <div className="add_brand_container">
      <div className="add_brand_header">
        <h1 className="add_brand_title">Update Gallery</h1>
        <div className="breadcrumb">
          <Home size={16} className="breadcrumb_home" />
          <ChevronRight size={14} className="breadcrumb_separator" />
          <span className="breadcrumb_current">Update Gallery</span>
        </div>
      </div>

      <div className="form_container">
        <form onSubmit={handleSubmit} className="form_content">
          <div className="form_row">
            <div className="form_group full_width">
              <label className="form_label">
                Gallery Title <span className="required">*</span>
              </label>
              <input
                id="gallery_title"
                type="text"
                name="gallery_title"
                value={formData.gallery_title}
                onChange={handleInputChange}
                placeholder="Enter Gallery Title"
                className="form_input"
              />
              {errors.gallery_title && <p className="error_text">{errors.gallery_title}</p>}
            </div>
          </div>

          <div className="form_row">
            <div className="form_group">
              <label className="form_label">Gallery Image <span className="required">*</span></label>
              <div className="file_upload_container">
                <input
                  type="file"
                  name="gallery_image"
                  id="gallery_image"
                  className="file_upload_input"
                  onChange={handleFileChange}
                  accept="image/*"
                />
                <label htmlFor="gallery_image" className="file_upload_button">
                  Choose File
                </label>
                <span className="file_upload_text">
                  {formData.gallery_image instanceof File
                    ? formData.gallery_image.name
                    : formData.gallery_image || 'No file chosen'}
                </span>
              </div>
              {formData.gallery_image && (
                <div className="image_preview">
                  <img
                    src={
                      formData.gallery_image instanceof File
                        ? URL.createObjectURL(formData.gallery_image)
                        : `/upload/gallery/${formData.gallery_image}`
                    }
                    alt="Gallery"
                    style={{ maxWidth: '50px', display: 'block', marginTop: '10px' }}
                  />
                </div>
              )}
              {errors.gallery_image && <p className="error_text">{errors.gallery_image}</p>}
            </div>
          </div>

          <div className="form_row">
            <div className="form_group full_width">
              <label className="form_label">
                Choose Category <span className="required">*</span>
              </label>
              <select
                className="form_select"
                name="gallery_cat_id"
                value={formData.gallery_cat_id}
                onChange={handleInputChange}
              >
                <option value="" disabled>
                  Choose Category
                </option>
                {galleryCategories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.cat_title}
                  </option>
                ))}
              </select>
              {errors.gallery_cat_id && <p className="error_text">{errors.gallery_cat_id}</p>}
            </div>
          </div>

          <div className="form_actions">
            <button type="submit" className="btn_save">
              Save
            </button>
            <button
              type="button"
              className="btn_cancel"
              onClick={() => navigate('/admin/gallery')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateGallery;
