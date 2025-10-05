import React, { useEffect, useState } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import '../../../assets/css/pages/admin/admin.css'
import { NavLink } from 'react-router-dom'
import { toast } from "react-toastify";
import axiosInstant from '../../../utils/axiosInstant'
import DeleteModal from '../../../components/DeleteModal';

const API_URL = import.meta.env.VITE_API_URL;

const Brand = () => {
    const [brands, setBrands] = useState([])

    // Function to fetch brands from the server
    const fetchBrands = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getBrand`);
            setBrands(response.data);
        } catch (error) {
            toast.error("Error fetching Brand!");
            console.error('Error fetching brands:', error);
        }
    };

    useEffect(() => {
        fetchBrands();
    }, []);

    // Function to handle status toggle
    const handleStatusToggle = async (id, newStatus) => {
        try {
            await axiosInstant.put(`${API_URL}/toggleBrandStatus/${id}`, {
                status: newStatus === 1 ? 0 : 1,
            });
            fetchBrands();
            toast.success("Brand status updated successfully!");
        } catch (error) {
            toast.error("Error toggling status!");
            console.error("Error toggling status:", error.response || error);
        }
    };

    // Function to handle brand deletion
    const handleDelete = async (id) => {
        try {
            await axiosInstant.delete(`${API_URL}/deleteBrand/${id}`);
            fetchBrands()
            toast.success("Brand deleted successfully!");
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
                    <h1 className="brand_title">Brand</h1>
                    <NavLink to={'/admin/add-brand'}>
                        <button
                            className="add_brand_btn"
                        >
                            <Plus size={16} />
                            Add Brand
                        </button>
                    </NavLink>
                </div>

                {/* Table Section */}
                <div className="brand_table_container">
                    <table className="brand_table">
                        <thead className="brand_table_header">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Image</th>
                                <th>Action</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {brands.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="brand_table_cell">No brands found</td>
                                </tr>
                            ) : (
                                brands.map((brand, index) => (
                                    <tr key={brand.id} className="brand_table_row">
                                        <td className="brand_table_cell">
                                            <span className="brand_id">{index + 1}</span>
                                        </td>
                                        <td className="brand_table_cell">
                                            <span className="brand_name">{brand.b_name}</span>
                                        </td>
                                        <td className="brand_table_cell">
                                            <span className="brand_image">
                                                <img
                                                    src={`/upload/brand/${brand.b_image}`}
                                                    alt={brand.b_name}

                                                />
                                            </span>
                                        </td>
                                        <td className="brand_table_cell">
                                            <div className="brand_actions">
                                                <NavLink to={`/admin/edit-brand/${brand.id}`}>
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
                                                        label={`Brand "${brand.b_name}"`}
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
            </div>
        </>
    )
}

export default Brand