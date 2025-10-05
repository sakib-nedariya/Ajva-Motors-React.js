import React, { useEffect, useState } from "react";
import "../../../assets/css/pages/admin/admin.css";
import axiosInstant from "../../../utils/axiosInstant";
import { Delete, Edit, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DeleteModal from "../../../components/DeleteModal";
import { toast } from "react-toastify";


const URL = import.meta.env.VITE_API_URL;

const GalleryCategory = () => {
  const [categories, setCategories] = useState([]);
  const [catTitle, setCatTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axiosInstant.get(`${URL}/getGalleryCategory`);
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!catTitle.trim()) return;

    try {
      if (editId) {
        // UPDATE
        await axiosInstant.put(`${URL}/updateGalleryCategory/${editId}`, {
          cat_title: catTitle,
        });
      } else {
        // ADD
        await axiosInstant.post(`${URL}/addGalleryCategory`, {
          cat_title: catTitle,
        });
      }

      setCatTitle("");
      setEditId(null);
      fetchCategories();
    } catch (err) {
      console.error("Error saving category:", err);
    }
  };

  const handleEdit = async (id) => {
    try {
      const res = await axiosInstant.get(`${URL}/getGalleryCategory/${id}`);
      setCatTitle(res.data.cat_title);
      setEditId(id);
    } catch (err) {
      console.error("Error fetching category by ID:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstant.delete(`${URL}/deleteGalleryCategory/${id}`);
      fetchCategories();
      toast.success("Gallery category deleted successfully!");
    } catch (err) {
      toast.error(err.response.data.message || "Error deleting category!");
      console.error("Error deleting gallery category:", err);
    }
  };

  const handleCancel = () => {
    setCatTitle("");
    setEditId(null);
    navigate("/admin/gallery");
  };

  return (
    <div className="brand_container">
      {/* Header Section */}
      <div className="brand_header">
        <h1 className="brand_title">Gallery Category</h1>
      </div>

      <div className="gallery-content">
        {/* TABLE SECTION */}
        <div className="table-wrapper">
          <table className="brand_table">
            <thead className="brand_table_header">
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="3" className="brand_table_cell">
                    No categories found
                  </td>
                </tr>
              ) : (
                categories.map((cat, index) => (
                  <tr
                    key={cat.id}
                    className="brand_table_row brand_table_row:hover"
                    style={{ backgroundColor: "white" }}
                  >
                    <td className="brand_table_cell">{index + 1}</td>
                    <td className="brand_table_cell">{cat.cat_title}</td>
                    <td className="brand_table_cell">
                      <div className="brand_actions">
                        <button
                          className="action_btn edit_btn"
                          onClick={() => handleEdit(cat.id)}
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        {/* <button
                          className="action_btn delete_btn"
                          onClick={() => handleDelete(cat.id)}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button> */}
                        <DeleteModal
                          onDelete={() => handleDelete(cat.id)}
                          label={`"Gallery Category" ${cat.cat_title}`}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* FORM SECTION */}
        <form className="category-form" onSubmit={handleSubmit}>
          <label>
            <span>* Category Title:</span>
            <input
              type="text"
              value={catTitle}
              onChange={(e) => setCatTitle(e.target.value)}
              placeholder="Enter Gallery Category Title"
            />
          </label>
          <div className="form-buttons">
            <button type="submit" className="save-btn">
              {editId ? "UPDATE" : "SAVE"}
            </button>
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GalleryCategory;
