import React, { useEffect, useState } from 'react';
import {
  Tag,
  Package,
  ShoppingCart,
  BookOpen,
  FileText,
} from 'lucide-react';
import '../../../assets/css/pages/admin/dashboard.css';
import axiosInstant from '../../../utils/axiosInstant';
import { NavLink } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;


const Dashboard = () => {
  const [brands, setBrands] = useState([])
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [blogCategory, setBlogCategory] = useState([])
  const [blog, setBlog] = useState([])

  useEffect(() => {
    fetchBrands();
    fetchCategories();
    fetchProducts()
    fetchBlogCategory()
    fetchBlog()
  }, []);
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

  const fetchCategories = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getAllCategories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error.response || error);
      toast.error("Failed to fetch categories. Please try again.");
    }
  };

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

  const fetchBlogCategory = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getALLBlogCategory`);
      setBlogCategory(response.data);
    } catch (error) {
      toast.error("Error fetching blogCategory!");
      console.error('Error fetching blogCategory:', error);
    }
  };

  const fetchBlog = async () => {
    try {
      const response = await axiosInstant.get(`${API_URL}/getALLBlog`);
      setBlog(response.data);
    } catch (error) {
      toast.error("Error fetching Blog!");
      console.error('Error fetching blog:', error);
    }
  };
  return (
    <>
      <div className="dashboard_container">
        {/* Header */}
        <div className="dashboard_header">
          <div style={{ display: 'contents' }}>
            <h1 className="dashboard_title">Dashboard</h1>
            <div className="breadcrumb">
              <span className="breadcrumb_home">Home</span>
              <span className="breadcrumb_separator">/</span>
              <span className="breadcrumb_current">Dashboard</span>
            </div>
          </div>
        </div>

        {/* Static Cards */}
        <div className="stats_grid">
          {/*Brand */}
          <div className="stats_card primary">
            <div className="stats_card_content">
              <div className="stats_info">
                <h3 className="stats_title">Brand</h3>
                <p className="stats_value">{brands.length} Brand</p>
                <NavLink to="/admin/brand">
                  <button className="view-details-btn">View Details</button>
                </NavLink>
              </div>
              <div className="stats_icon">
                <Tag size={24} />
              </div>
            </div>
          </div>

          {/*product category */}
          <div className="stats_card primary">
            <div className="stats_card_content">
              <div className="stats_info">
                <h3 className="stats_title">Product Category</h3>
                <p className="stats_value">{categories.length} Product Category</p>
                <NavLink to={"/admin/product-category"}>
                  <button className="view-details-btn">View Details</button>
                </NavLink>
              </div>
              <div className="stats_icon">
                <Package size={24} />
              </div>
            </div>
          </div>

          {/*Product */}
          <div className="stats_card primary">
            <div className="stats_card_content">
              <div className="stats_info">
                <h3 className="stats_title">Product</h3>
                <p className="stats_value">{products.length} Product</p>
                <NavLink to={"/admin/product"}>
                  <button className="view-details-btn">View Details</button>
                </NavLink>
              </div>
              <div className="stats_icon">
                <ShoppingCart size={24} />
              </div>
            </div>
          </div>

          {/*blog Category */}
          <div className="stats_card primary">
            <div className="stats_card_content">
              <div className="stats_info">
                <h3 className="stats_title">Blog Category</h3>
                <p className="stats_value">{blogCategory.length} Blog Category</p>
                <NavLink to={"/admin/blog-category"}>
                  <button className="view-details-btn">View Details</button>
                </NavLink>
              </div>
              <div className="stats_icon">
                <BookOpen size={24} />
              </div>
            </div>
          </div>

          {/*blog`*/}
          <div className="stats_card primary">
            <div className="stats_card_content">
              <div className="stats_info">
                <h3 className="stats_title">Blog Post</h3>
                <p className="stats_value">{blog.length} Blog Post</p>
                <NavLink to={"/admin/blog"}>
                  <button className="view-details-btn">View Details</button>
                </NavLink>
              </div>
              <div className="stats_icon">
                <FileText size={24} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Dashboard;
