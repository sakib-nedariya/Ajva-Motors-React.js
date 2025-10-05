import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstant from "../../../utils/axiosInstant";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL;

const UpdateAllGallery = () => {
  const [images, setImages] = useState([]);
  const [galleryCategory, setGalleryCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const navigate = useNavigate();
  const { categoryId } = useParams();

  useEffect(() => {
    fetchGalleryCategory();
    if (categoryId) {
      setSelectedCategory(categoryId);
    }
  }, [categoryId]);

  const fetchGalleryCategory = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getGalleryCategory`);
      setGalleryCategory(response.data);
    } catch (error) {
      console.error("Error fetching gallery categories:", error);
      toast.error("Error fetching gallery categories")
    }
  };

  const fetchGalleryImages = async (categoryId) => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getAllGalleryImageById/${categoryId}`);
      const galleryData = response.data.map((item) => ({
        id: item.id,
        file: null,
        preview: `/upload/gallery/${item.gallery_image}`,
        originalImageName: item.gallery_image,
        title: item.gallery_title,
        category: item.gallery_cat_id,
      }));
      setImages(galleryData);
    } catch (error) {
      console.error("Error fetching gallery images:", error);
      toast.error("Error fetching gallery images");
    }
  };

  useEffect(() => {
    if (selectedCategory) {
      fetchGalleryImages(selectedCategory);
    } else {
      setImages([]);
    }
  }, [selectedCategory]);

  const handleInputChange = (id, field, value) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, [field]: value } : img))
    );
  };

  const handleFileChange = (id, file) => {
    setImages((prev) =>
      prev.map((img) =>
        img.id === id
          ? { ...img, file, preview: URL.createObjectURL(file) }
          : img
      )
    );
  };

  const handleCancel = () => {
    setImages([]);
    navigate("/admin/gallery");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    for (let img of images) {
      if (!img.title || !img.category) {
        alert("Please fill all fields for every image.");
        return;
      }
    }

    try {
      for (let img of images) {
        const formData = new FormData();
        formData.append("gallery_title", img.title);
        formData.append("gallery_cat_id", img.category);
        if (img.file) {
          formData.append("gallery_image", img.file);
          formData.append("existing_image", img.originalImageName);
        } else {
          formData.append("existing_image", img.originalImageName);
        }

        await axiosInstant.put(
          `${API_URL}/updateAllGalleryImage/${img.id}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
      }

      toast.success("Gallery images updated successfully!");
      navigate("/admin/gallery");
      setImages([]);
    } catch (error) {
      console.error("Error updating images:", error);
      toast.error("Error updating gallery images");
    }
  };

  return (
    <div className="gallery-wrapper">
      <h2 className="gallery-heading">
        Update Gallery Images
      </h2>

      {selectedCategory && (
        <form onSubmit={handleSubmit}>
          <div className="table-container">
            <table className="gallery-table">
              <thead>
                <tr>
                  <th className="image-header">Image</th>
                  <th className="title-header">Title</th>
                  <th className="category-header">Category</th>
                </tr>
              </thead>
              <tbody>
                {images.map((img) => (
                  <tr key={img.id}>
                    <td className="image-cell" style={{ display: "flex", gap: "20px" }}>
                      <img
                        src={img.preview}
                        alt="preview"
                        className="thumb"
                        style={{ width: "48px", height: "50px" }}
                      />

                      <input
                        type="file"
                        accept="image/*"
                        className="file-input"
                        onChange={(e) => handleFileChange(img.id, e.target.files[0])}
                      />
                    </td>
                    <td className="title-cell">
                      <input
                        type="text"
                        value={img.title}
                        placeholder="Enter Gallery Title"
                        required
                        className="title-input"
                        onChange={(e) =>
                          handleInputChange(img.id, "title", e.target.value)
                        }
                      />
                    </td>
                    <td className="category-cell">
                      <select
                        value={img.category}
                        required
                        className="category-select"
                        onChange={(e) =>
                          handleInputChange(img.id, "category", e.target.value)
                        }
                      >
                        <option value="">Choose Category</option>
                        {galleryCategory.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.cat_title}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {images.length > 0 && (
              <div className="button-group">
                <button type="submit" className="save-btn">
                  Save All
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </form>
      )}
    </div>
  );
};

export default UpdateAllGallery;
