import React, { useState } from "react";
import axios from "axios";

const Addcakes = ({ categories = [] }) => {
  const [product_name, setProductName] = useState("");
  const [product_description, setProductDescription] = useState("");
  const [product_cost, setProductCost] = useState("");
  const [product_photo, setProductPhoto] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const fallbackCategories = [
    "Wedding",
    "Birthday",
  ];

  const categoryList =
    Array.isArray(categories) && categories.length > 0
      ? categories
      : fallbackCategories;

  const submit = async (e) => {
    e.preventDefault();

    if (!selectedCategory) {
      setError("Please select a category");
      return;
    }

    try {
      setLoading("Uploading...");
      setError("");
      setSuccess("");

      const data = new FormData();
      data.append("product_name", product_name);
      data.append("product_description", product_description);
      data.append("product_cost", product_cost);
      data.append("category", selectedCategory);

      if (product_photo) {
        data.append("product_photo", product_photo);
      }

      const res = await axios.post(
        "http://elijahfungo.alwaysdata.net/api/addproducts",
        data
      );

      setSuccess(res.data.message || "Product uploaded successfully");

      
      setProductName("");
      setProductDescription("");
      setProductCost("");
      setProductPhoto(null);
      setSelectedCategory("");

    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Something went wrong"
      );
    } finally {
      setLoading("");
    }
  };

  return (
    <div className="col-md-6 mx-auto card p-3 shadow mt-3">
      <h4 className="text-center">Add cakes</h4>

      <form onSubmit={submit} className="bg-dark p-3">
        <p className="text-warning">{loading}</p>
        <p className="text-success">{success}</p>
        <p className="text-danger">{error}</p>

        <input
          className="form-control mb-2"
          placeholder="Product Name"
          value={product_name}
          onChange={(e) => setProductName(e.target.value)}   
          required
        />

        <textarea
          className="form-control mb-2"
          placeholder="Product Description"
          value={product_description}
          onChange={(e) => setProductDescription(e.target.value)}  
          required
        />

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Product Cost"
          value={product_cost}
          onChange={(e) => setProductCost(e.target.value)}   
          required
        />

        <input
          type="file"
          className="form-control mb-2"
          onChange={(e) => setProductPhoto(e.target.files[0])}  
        />

        <select
          className="form-control mb-3"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)} 
          required
        >
          <option value="">Select Category</option>

          {categoryList.map((cat, index) => {
            const value = typeof cat === "object" ? cat.name : cat;

            return (
              <option key={index} value={value}>
                {value}
              </option>
            );
          })}
        </select>

        <button
          className="btn btn-info w-100 text-white"
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload Product"}
        </button>
      </form>
    </div>
  );
};

export default Addcakes;