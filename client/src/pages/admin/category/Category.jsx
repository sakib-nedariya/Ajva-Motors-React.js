import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import "../../../assets/css/pages/admin/admin.css";
import { NavLink, useNavigate } from "react-router-dom";
import axiosInstant from "../../../utils/axiosInstant";
import { toast } from "react-toastify";
import DeleteModal from "../../../components/DeleteModal";

const API_URL = import.meta.env.VITE_API_URL;
const EDITOR_KEY = import.meta.env.VITE_EDITOR_KEY


const Category = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  // Function to fetch categories from the server
  const fetchCategories = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getAllCategories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error.response || error);
      toast.error("Failed to fetch categories. Please try again.");
    }
  };

  // Function to handle category deletion
  const handleDelete = async (id) => {
    try {
      await axiosInstant.delete(`${API_URL}/deleteCategory/${id}`);
      // setCategories(categories.filter((cat) => cat.id !== id));
      fetchCategories()
      toast.success("Category deleted successfully!");
    } catch (error) {
      console.error("Error deleting category:", error.response || error);
      toast.error(error.response.data.message || "Failed to delete category.");
    }
  };

  // Function to handle category editing
  const handleEdit = (id) => {
    navigate(`/admin/edit-product-category/${id}`);
  };

  // Function to handle status toggle
  const handleStatusToggle = async (id, newStatus) => {
    try {
      await axiosInstant.put(`${API_URL}/toggleCategoryStatus/${id}`, {
        status: newStatus === 1 ? 0 : 1,
      });
      fetchCategories();
      toast.success("Category status updated successfully!");
    } catch (error) {
      console.error("Error toggling status:", error.response || error);
      toast.error("Failed to update status.");
    }
  };

  return (
    <div className="brand_container">
      {/* Header Section */}
      <div className="brand_header">
        <h1 className="brand_title">Product Category</h1>
        <NavLink to="/admin/add-product-category">
          <button className="add_brand_btn">
            <Plus size={16} />
            Add Category
          </button>
        </NavLink>
      </div>

      <div className="brand_table_container">
        <table className="brand_table">
          <thead className="brand_table_header">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Title</th>
              <th>Image</th>
              <th>Sub Category</th>
              <th>Brand</th>
              <th>Action</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="7" className="brand_table_cell">
                  No Category Found
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} className="brand_table_row">
                  <td className="brand_table_cell">
                    <span className="brand_id">{category.id}</span>
                  </td>
                  <td className="brand_table_cell">
                    <span className="brand_name">{category.c_name}</span>
                  </td>
                  <td className="brand_table_cell">
                    <span className="brand_name">{category.c_title}</span>
                  </td>
                  <td className="brand_table_cell">
                    <span className="brand_image">
                      <img
                        src={`/upload/category/${category.c_image}`}
                        alt={category.c_image} />
                    </span>
                  </td>
                  <td className="brand_table_cell">
                    <span className="brand_number">
                      {category.sub_category_name ? category.sub_category_name : "None Of Above"}
                    </span>
                  </td>

                  <td className="brand_table_cell">
                    <span className="brand_number">
                      {category.brand_name || "None Of Above"}
                    </span>
                  </td>

                  <td className="brand_table_cell">
                    {category.brand_id !== 0 && (
                      <div className="brand_actions">
                        <button
                          onClick={() => handleEdit(category.id)}
                          className="action_btn edit_btn"
                          title="Edit Category"
                        >
                          <Edit size={16} />
                        </button>
                        <>
                          <DeleteModal
                            onDelete={() => handleDelete(category.id)}
                            label={`Category "${category.c_name}"`}
                          />
                        </>
                      </div>
                    )}
                  </td>
                  <td className="brand_table_cell">
                    {category.brand_id !== 0 && (
                      <label className="status_toggle">
                        <input
                          type="checkbox"
                          checked={category.status === 1}
                          onChange={() => handleStatusToggle(category.id, category.status)}
                        />
                        <span className="toggle_slider"></span>
                      </label>
                    )}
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

export default Category;