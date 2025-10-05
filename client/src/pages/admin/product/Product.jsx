import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import '../../../assets/css/pages/admin/admin.css';
import { NavLink } from 'react-router-dom';
import { toast } from 'react-toastify';
import axiosInstant from '../../../utils/axiosInstant';
import PDF from '../../../assets/images/PDF_file_icon.svg.png';
import DeleteModal from '../../../components/DeleteModal';

const API_URL = import.meta.env.VITE_API_URL;

const Product = () => {
    const [products, setProducts] = useState([]);

    // Function to fetch products from the server
    const fetchProducts = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getProductsWithCategory`);
            setProducts(response.data);
        } catch (error) {
            toast.error('Error fetching Product!');
            console.error('Error fetching products:', error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Function to handle status toggle
    const handleStatusToggle = async (id, currentStatus) => {
        try {
            await axiosInstant.put(`${API_URL}/toggleProductStatus/${id}`, {
                status: currentStatus === 1 ? 0 : 1,
            });
            fetchProducts();
            toast.success('Product status updated successfully!');
        } catch (error) {
            toast.error('Error toggling status!');
            console.error('Error toggling status:', error.response || error);
        }
    };

    // Function to handle product deletion
    const handleDelete = async (id) => {
        try {
            await axiosInstant.delete(`${API_URL}/deleteProduct/${id}`);
            fetchProducts();
            toast.success('Product deleted successfully!');
        } catch (error) {
            toast.error('Error deleting Product!');
            console.error('Failed to delete product:', error);
        }
    };

    return (
        <div className="brand_container">
            {/* Header Section */}
            <div className="brand_header">
                <h1 className="brand_title">Product</h1>
                <NavLink to={'/admin/add-product'}>
                    <button className="add_brand_btn">
                        <Plus size={16} />
                        Add Product
                    </button>
                </NavLink>
            </div>

            {/* Table Section */}
            <div className="brand_table_container">
                <table className="brand_table">
                    <thead className="brand_table_header">
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Image</th>
                            <th>PDF</th>
                            <th>Category</th>
                            <th>Brand</th>
                            <th>Action</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="brand_table_cell">No products found</td>
                            </tr>
                        ) : (
                            products.map((pro, index) => (
                                <tr key={pro.id} className="brand_table_row">
                                    <td className="brand_table_cell">
                                        <span className="brand_id">{index + 1}</span>
                                    </td>
                                    <td className="brand_table_cell">
                                        <span className="brand_name">{pro.p_title}</span>
                                    </td>
                                    <td className="brand_table_cell">
                                        <span className="brand_image">
                                            <img
                                                src={`/upload/product/${pro.p_thumbnail}`}
                                                alt={pro.p_title}
                                            />
                                        </span>
                                    </td>
                                    <td className="brand_table_cell">
                                        {pro.p_brochure && pro.p_brochure !== "null" ? (
                                            <a
                                                href={`/upload/product/${pro.p_brochure}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <img
                                                    src={PDF}
                                                    alt="PDF"
                                                    className="pdf_icon"
                                                    style={{
                                                        width: '40px',
                                                        height: '40px',
                                                        objectFit: 'contain',
                                                        display: 'block'
                                                    }}
                                                />
                                            </a>
                                        ) : "No PDF"}
                                    </td>

                                    <td className="brand_table_cell">
                                        <span className="brand_name">{pro.category_name}</span>
                                    </td>

                                    <td className="brand_table_cell">
                                        <span className="brand_name">{pro.brand_name}</span>
                                    </td>

                                    <td className="brand_table_cell">
                                        <div className="brand_actions">
                                            <NavLink to={`/admin/edit-product/${pro.id}`}>
                                                <button
                                                    className="action_btn edit_btn"
                                                    title="Edit Product"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                            </NavLink>
                                            <>
                                                <DeleteModal
                                                    onDelete={() => handleDelete(pro.id)}
                                                    label={`Product "${pro.p_title}"`}
                                                />
                                            </>
                                        </div>
                                    </td>
                                    <td className="brand_table_cell">
                                        <label className="status_toggle">
                                            <input
                                                type="checkbox"
                                                checked={pro.status === 1}
                                                onChange={() => handleStatusToggle(pro.id, pro.status)}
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
    );
};

export default Product;
