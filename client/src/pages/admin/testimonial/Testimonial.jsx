import React, { useEffect, useState } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import '../../../assets/css/pages/admin/admin.css'
import { NavLink } from 'react-router-dom'
import { toast } from "react-toastify";
import axiosInstant from '../../../utils/axiosInstant'
import DeleteModal from '../../../components/DeleteModal';

const API_URL = import.meta.env.VITE_API_URL;

const Testimonial = () => {
    const [testimonial, setTestimonial] = useState([])

    // Function to fetch brands from the server
    const fetchTestimonial = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getTestimonial`);
            setTestimonial(response.data);
        } catch (error) {
            toast.error("Error fetching Brand!");
            console.error('Error fetching brands:', error);
        }
    };

    useEffect(() => {
        fetchTestimonial();
    }, []);

    // Function to handle status toggle
    const handleStatusToggle = async (id, newStatus) => {
        try {
            await axiosInstant.put(`${API_URL}/toggleTestimonialStatus/${id}`, {
                status: newStatus === 1 ? 0 : 1,
            });
            fetchTestimonial();
            toast.success("Brand status updated successfully!");
        } catch (error) {
            toast.error("Error toggling status!");
            console.error("Error toggling status:", error.response || error);
        }
    };

    // Function to handle brand deletion
    const handleDelete = async (id) => {
        try {
            await axiosInstant.delete(`${API_URL}/deleteTestimonial/${id}`);
            toast.success("Testimonial deleted successfully!");
            fetchTestimonial()
        } catch (error) {
            toast.error(error.response.data.message);
            console.error("Failed to delete brand:", error);
        }
    };

    return (
        <>
            <div className="brand_container">
                {/* Header Section */}
                <div className="brand_header">
                    <h1 className="brand_title">Testimonial</h1>
                    <NavLink to={'/admin/add-testimonial'}>
                        <button
                            className="add_brand_btn"
                        >
                            <Plus size={16} />
                            Add Testimonial
                        </button>
                    </NavLink>
                </div>

                {/* Table Section */}
                <div className="brand_table_container">
                    <table className="brand_table">
                        <thead className="brand_table_header">
                            <tr>
                                <th>ID</th>
                                <th>Profile</th>
                                <th>Product</th>
                                <th>Title</th>
                                <th>Action</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {testimonial.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="brand_table_cell">No testimonial found</td>
                                </tr>
                            ) : (
                                testimonial.map((brand, index) => (
                                    <tr key={brand.id} className="brand_table_row">
                                        <td className="brand_table_cell">
                                            <span className="brand_id">{index + 1}</span>
                                        </td>
                                        <td className="brand_table_cell">
                                            <span className="brand_image">
                                                <img
                                                    src={`/upload/testimonial/${brand.testimonial_image}`}
                                                    alt={brand.testimonial_image}

                                                />
                                            </span>
                                        </td>
                                        <td className="brand_table_cell">
                                            <span className="brand_name">{brand.product_id}</span>
                                        </td>

                                        <td className="brand_table_cell">
                                            <span className="brand_name">{brand.testimonial_title}</span>
                                        </td>

                                        <td className="brand_table_cell">
                                            <div className="brand_actions">
                                                <NavLink to={`/admin/edit-testimonial/${brand.id}`}>
                                                    <button
                                                        className="action_btn edit_btn"
                                                        title="Edit Brand"
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                </NavLink>
                                                <>
                                                    <DeleteModal
                                                        onDelete={() => handleDelete(brand.id)}
                                                        label={`Brand "${brand.testimonial_title}"`}
                                                    />
                                                </>
                                            </div>
                                        </td>
                                        <td className="brand_table_cell">
                                            <label className="status_toggle">
                                                <input
                                                    type="checkbox"
                                                    checked={brand.status === 1}
                                                    onChange={() => handleStatusToggle(
                                                        brand.id,
                                                        brand.status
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
            </div >
        </>
    )
}

export default Testimonial
