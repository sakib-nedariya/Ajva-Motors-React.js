import React, { useEffect, useState } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import '../../../assets/css/pages/admin/admin.css'
import { NavLink } from 'react-router-dom'
import { toast } from "react-toastify";
import axiosInstant from '../../../utils/axiosInstant'
import DeleteModal from '../../../components/DeleteModal';

const API_URL = import.meta.env.VITE_API_URL;

const Blog = () => {
    const [blog, setBlog] = useState([])

    const fetchBlog = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getALLBlog`);
            setBlog(response.data);
        } catch (error) {
            toast.error("Error fetching Blog!");
            console.error('Error fetching blog:', error);
        }
    };

    useEffect(() => {
        fetchBlog();
    }, []);

    // Function to handle status toggle
    const handleStatusToggle = async (id, newStatus) => {
        try {
            await axiosInstant.put(`${API_URL}/toggleBlogStatus/${id}`, {
                status: newStatus === 1 ? 0 : 1,
            });
            fetchBlog();
            toast.success("Blog status updated successfully!");
        } catch (error) {
            toast.error("Error toggling status!");
            console.error("Error toggling status:", error.response || error);
        }
    };

    // Function to handle brand deletion
    const handleDelete = async (id) => {
        try {
            await axiosInstant.delete(`${API_URL}/deleteBlog/${id}`);
            fetchBlog()
            toast.success("Blog deleted successfully!");
        } catch (error) {
            toast.error("Error deleting Blog!");
            console.error("Failed to delete Blog:", error);
        }
    };

    return (
        <>
            <div className="brand_container">
                {/* Header Section */}
                <div className="brand_header">
                    <h1 className="brand_title">Blog</h1>
                    <NavLink to={'/admin/add-blog'}>
                        <button
                            className="add_brand_btn"
                        >
                            <Plus size={16} />
                            Add Blog
                        </button>
                    </NavLink>
                </div>

                {/* Table Section */}
                <div className="brand_table_container">
                    <table className="brand_table">
                        <thead className="brand_table_header">
                            <tr>
                                <th>ID</th>
                                <th>Thumbnail</th>
                                <th>Title</th>
                                <th>category</th>
                                <th>Action</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {blog.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="brand_table_cell">No blog found</td>
                                </tr>
                            ) : (
                                blog.map((Blog, index) => (
                                    <tr key={Blog.id} className="brand_table_row">
                                        <td className="brand_table_cell">
                                            <span className="brand_id">{index + 1}</span>
                                        </td>
                                        <td className="brand_table_cell">
                                            <span className="brand_image">
                                                <img
                                                    src={`/upload/blog/${Blog.blog_thumbnail}`}
                                                    alt={Blog.b_name}

                                                />
                                            </span>
                                        </td>

                                        <td className="brand_table_cell">
                                            <span className="brand_name">{Blog.blog_title}</span>
                                        </td>

                                        <td className="brand_table_cell">
                                            <span className="brand_name">{Blog.blog_cat_title}</span>
                                        </td>

                                        <td className="brand_table_cell">
                                            <div className="brand_actions">
                                                <NavLink to={`/admin/edit-blog/${Blog.id}`}>
                                                    <button
                                                        className="action_btn edit_btn"
                                                        title="Edit Brand"
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                </NavLink>
                                                <>
                                                    <DeleteModal
                                                        onDelete={() => handleDelete(Blog.id)}
                                                        label={`Brand "${Blog.b_name}"`}
                                                    />
                                                </>
                                            </div>
                                        </td>
                                        <td className="brand_table_cell">
                                            <label className="status_toggle">
                                                <input
                                                    type="checkbox"
                                                    checked={Blog.status === 1}
                                                    onChange={() => handleStatusToggle(
                                                        Blog.id,
                                                        Blog.status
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

export default Blog