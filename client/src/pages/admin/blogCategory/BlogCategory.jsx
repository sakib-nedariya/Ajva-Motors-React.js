import React, { useEffect, useState } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import '../../../assets/css/pages/admin/admin.css'
import { NavLink } from 'react-router-dom'
import { toast } from "react-toastify";
import axiosInstant from '../../../utils/axiosInstant'
import DeleteModal from '../../../components/DeleteModal';

const API_URL = import.meta.env.VITE_API_URL;

const BlogCategory = () => {
    const [blogCategory, setBlogCategory] = useState([])

    const fetchBlogCategory = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getALLBlogCategory`);
            setBlogCategory(response.data);
        } catch (error) {
            toast.error("Error fetching blogCategory!");
            console.error('Error fetching blogCategory:', error);
        }
    };

    useEffect(() => {
        fetchBlogCategory();
    }, []);

    // Function to handle status toggle
    const handleStatusToggle = async (id, newStatus) => {
        try {
            await axiosInstant.put(`${API_URL}/toggleBlogCategoryStatus/${id}`, {
                status: newStatus === 1 ? 0 : 1,
            });
            fetchBlogCategory();
            toast.success("Blog status updated successfully!");
        } catch (error) {
            toast.error("Error toggling status!");
            console.error("Error toggling status:", error.response || error);
        }
    };

    // Function to handle brand deletion
    const handleDelete = async (id) => {
        try {
            await axiosInstant.delete(`${API_URL}/deleteBlogCategory/${id}`);
            fetchBlogCategory()
            toast.success("Blog Category deleted successfully!");
        } catch (error) {
            toast.error(error.response.data.message || "Error deleting blog category!");
            console.error("Failed to delete blog category:", error);
        }
    };

    return (
        <>
            <div className="brand_container">
                {/* Header Section */}
                <div className="brand_header">
                    <h1 className="brand_title">Blog Category</h1>
                    <NavLink to={'/admin/add-blog-category'}>
                        <button
                            className="add_brand_btn"
                        >
                            <Plus size={16} />
                            Add Blog Category
                        </button>
                    </NavLink>
                </div>

                {/* Table Section */}
                <div className="brand_table_container">
                    <table className="brand_table">
                        <thead className="brand_table_header">
                            <tr>
                                <th>ID</th>
                                <th>Icon</th>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Action</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {blogCategory.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="brand_table_cell">No blogCategory found</td>
                                </tr>
                            ) : (
                                blogCategory.map((item, index) => (
                                    <tr key={item.id} className="brand_table_row">
                                        <td className="brand_table_cell">
                                            <span className="brand_id">{index + 1}</span>
                                        </td>
                                        <td className="brand_table_cell">
                                            <span className="brand_image">
                                                <img
                                                    src={`/upload/blogCategory/${item.cat_icon}`}
                                                    alt={item.b_name}
                                                />
                                            </span>
                                        </td>

                                        <td className="brand_table_cell">
                                            <span className="brand_image">
                                                <img
                                                    src={`/upload/blogCategory/${item.cat_image}`}
                                                    alt={item.b_name}

                                                />
                                            </span>
                                        </td>

                                        <td className="brand_table_cell">
                                            <span className="brand_name">{item.cat_title}</span>
                                        </td>

                                        <td className="brand_table_cell">
                                            <div className="brand_actions">
                                                <NavLink to={`/admin/edit-blog-category/${item.id}`}>
                                                    <button
                                                        className="action_btn edit_btn"
                                                        title="Edit Brand"
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                </NavLink>
                                                <>
                                                    <DeleteModal
                                                        onDelete={() => handleDelete(item.id)}
                                                        label={`Brand "${item.cat_title}"`}
                                                    />
                                                </>
                                            </div>
                                        </td>
                                        <td className="brand_table_cell">
                                            <label className="status_toggle">
                                                <input
                                                    type="checkbox"
                                                    checked={item.status === 1}
                                                    onChange={() => handleStatusToggle(
                                                        item.id,
                                                        item.status
                                                    )}
                                                />
                                                <span className="toggle_slider"></span>
                                            </label>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default BlogCategory