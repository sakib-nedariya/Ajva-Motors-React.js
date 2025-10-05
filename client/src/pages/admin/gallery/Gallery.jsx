import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import '../../../assets/css/pages/admin/gallery.css';
import { NavLink, useNavigate } from 'react-router-dom';
import axiosInstant from '../../../utils/axiosInstant';
import { toast } from 'react-toastify'; // Added react-toastify

const API_URL = import.meta.env.VITE_API_URL;

const Gallery = () => {
    const navigate = useNavigate();
    const [getGallery, setGetGallery] = useState([])
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');

    const getGalleryData = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getGalleryImage`);
            setGetGallery(response.data);

        } catch (error) {
            console.error('Error fetching gallery:', error);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getGalleryCategory`);
            setCategories(res.data);
        } catch (err) {
            console.error("Error fetching categories:", err);
        }
    };
    useEffect(() => {
        getGalleryData();
        fetchCategories();
    }, []);

    // Filter gallery data based on selected category
    const filteredGallery = selectedCategory
        ? getGallery.filter(item => item.gallery_cat_id === parseInt(selectedCategory))
        : getGallery;



    const deleteAllGallery = async (id) => {
        if (!id) {
            toast.error('Please select a category to delete.'); // Show toast if no category selected
            return;
        } if (window.confirm('Are you sure you want to delete this gallery?')) {
            try {
                await axiosInstant.delete(`${API_URL}/deleteAllGalleryImage/${id}`);
                getGalleryData();
            } catch (error) {
                console.error('Error deleting gallery:', error);
            }
        }
    };

    const handleDelete = async (id) => {
        const confirm = window.confirm("Are you sure you want to delete this item?")
        if (confirm)
            try {
                await axiosInstant.delete(`${API_URL}/deleteGalleryImage/${id}`);
                getGalleryData()
                toast.success("Gallery Image deleted successfully!");
            } catch (error) {
                toast.error("Error deleting gallery!");
                console.error("Failed to delete gallery:", error);
            }
    };

    const handleEditAll = () => {
        if (!selectedCategory) {
            toast.error('Please select a category to edit.'); // Show toast if no category selected
            return;
        }
        navigate(`/admin/update-all-gallery/${selectedCategory}`); // Navigate if category selected
    };

    return (
        <div className="brand_container">
            {/* Header */}
            <div className="brand_header">
                <div>
                    <h1 className="brand_title">Gallery</h1>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <NavLink to={'/admin/gallery-category'}>
                        <button className="add_brand_btn">
                            <Plus size={16} />
                            Add Category
                        </button>
                    </NavLink>

                    <NavLink to={'/admin/add-gallery'}>
                        <button className="add_brand_btn">
                            <Plus size={16} />
                            Add Images
                        </button>
                    </NavLink>
                </div>
            </div>

            {/* Filter Section */}
            <div className="gallery_filter_section">
                <div className="gallery_filter_header">
                    <div className="gallery_filter_left">
                        <span className="gallery_filter_label">Gallery Categories :</span>

                        <select
                            className="form_select gallery_category_select"
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="" selected>Choose Category</option>
                            {categories.map(category => (
                                <option key={category.id} value={category.id}>
                                    {category.cat_title}
                                </option>
                            ))}
                        </select>

                    </div>
                    <div className="gallery_filter_actions">
                        <button className="gallery_action_btn delete_all_btn"
                            onClick={() => { deleteAllGallery(selectedCategory) }}
                        >
                            <Trash2 size={16} />
                            Delete All Records
                        </button>

                        <button className="gallery_action_btn edit_all_btn"
                            onClick={handleEditAll}
                        >
                            <Edit size={16} />
                            Edit All Records
                        </button>
                    </div>
                </div>
            </div>

            {/* Gallery Grid 
            */}

            <div className="gallery_grid">
                {filteredGallery.length > 0 ? (
                    filteredGallery.map(item => (
                        <div key={item.id} className="gallery_card">
                            <div className="gallery_image_container">
                                <img
                                    src={`/upload/gallery/${item.gallery_image}`}
                                    alt={`Gallery item ${item.id}`}
                                    className="gallery_image"
                                />
                                <div className="gallery_overlay">
                                    <div className="gallery_actions">
                                        <NavLink to={`/admin/update-gallery/${item.id}`}>
                                            <button className="gallery_overlay_btn edit_btn">
                                                <span> <Edit size={16} /></span>
                                            </button>
                                        </NavLink>

                                        <button className="gallery_overlay_btn delete_btn">
                                            <span onClick={() => handleDelete(item.id)}><Trash2 size={16} /></span>
                                        </button>

                                    </div>
                                </div>
                            </div>
                            <div className="gallery_card_content">
                                <div className="gallery_card_info">
                                    <span className="gallery_card_category">{item.gallery_cat_title}</span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="gallery_empty_state">
                        <h3>No Images Found</h3>
                        <p>Try selecting a different category.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Gallery;







