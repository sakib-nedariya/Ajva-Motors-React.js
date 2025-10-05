import React, { useState, useEffect } from "react";
import axiosInstant from "../../../utils/axiosInstant";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify'; // Added react-toastify

const API_URL = import.meta.env.VITE_API_URL;

const AddGallery = () => {
  const [images, setImages] = useState([]);
  const [galleryCategory, setGalleryCategory] = useState([]);


  const navigate = useNavigate();

  useEffect(() => {
    fetchGalleryCategory();
  }, []);

  const fetchGalleryCategory = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getGalleryCategory`);
      setGalleryCategory(response.data);
    } catch (error) {
      console.error("Error fetching gallery categories:", error);
      toast.error("Error fetching gallery categories");
    }
  };


  const handleFiles = (files) => {
    const newImages = Array.from(files).map((file, index) => ({
      id: Date.now() + index,
      file,
      preview: URL.createObjectURL(file),
      title: "",
      category: "",
    }));
    setImages((prev) => [...prev, ...newImages]);
  };

  const handleInputChange = (id, field, value) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, [field]: value } : img))
    );
  };

  const handleDelete = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleCancle = () => {
    setImages([]);
    navigate("/admin/gallery");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    for (let img of images) {
      if (!img.title || !img.category || !img.file) {
        alert("Please fill all fields for every image.");
        return;
      }
    }

    try {
      for (let img of images) {
        const formData = new FormData();
        formData.append("gallery_title", img.title);
        formData.append("gallery_cat_id", img.category);
        formData.append("gallery_image", img.file);

        await axiosInstant.post(`${API_URL}/addGalleryImage`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      }

      alert("All images uploaded successfully!");
      toast.success("Gallery images added successfully!");
      navigate("/admin/gallery");
      setImages([]);
    } catch (error) {
      console.error("Error uploading images:", error);
      toast.error("Upload failed. Please try again.");
    }
  };

  return (
    <div className="gallery-wrapper">
      <h2 className="gallery-heading">Add Images</h2>

      <form onSubmit={handleSubmit}>
        <div
          className="file_upload_container"
          onDrop={(e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
          }}
          onDragOver={(e) => e.preventDefault()}
          style={{
            width: "100%",
            height: "200px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            marginBottom: "20px",
            textAlign: "center",
            border: "2px dashed #ccc",
            borderRadius: "10px",
            background: "#f9f9f9",
            position: "relative",
          }}
        >
          <input
            type="file"
            id="gallery_image"
            name="gallery_image"
            className="file_upload_input"
            onChange={(e) => handleFiles(e.target.files)}
            accept="image/*"
            multiple
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              top: 0,
              left: 0,
              opacity: 0,
              cursor: "pointer",
            }}
          />
          <label htmlFor="gallery_image">Drag & Drop Images Here</label>
          <div style={{ paddingBottom: "10px" }}>OR</div>
          <label htmlFor="gallery_image" className="file_upload_button">
            Choose Files
          </label>
          <p className="upload-note">
            (Only jpg, png, webp, and jpeg files supported)
          </p>
        </div>

        <div className="table-container">
          <table className="gallery-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Category</th>
                <th>Operation</th>
              </tr>
            </thead>
            <tbody>
              {images.map((img, idx) => (
                <tr key={img.id}>
                  <td>
                    <img src={img.preview} alt="preview" className="thumb" />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={img.title}
                      placeholder={`Enter Gallery Title ${idx + 1}`}
                      required
                      onChange={(e) =>
                        handleInputChange(img.id, "title", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <select
                      value={img.category}
                      required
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
                  <td>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDelete(img.id)}
                    >
                      ✖
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {images.length > 0 && (
            <div className="button-group">
              <button type="submit" className="save-btn">
                SAVE
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancle}
              >
                CANCEL
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddGallery;
