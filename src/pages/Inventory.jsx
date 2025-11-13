import React, { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import "./Inventory.css";

function Inventory() {
  const [inventory, setInventory] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/Inventory/list");
        const data = response.data.map((item) => ({
          id: item.id,
          name: item.productName,
          category: item.categoryName,
          stock: item.stock,
          price: item.price,
          isActive: item.isActive,
          createdDate: item.createdDate,
        }));

        setInventory(data);
        setFilteredData(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching inventory:", err);
        setError("Failed to load inventory data.");
        setLoading(false);
      }
    };

    fetchInventory();
  }, []);

  useEffect(() => {
    const results = inventory.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(results);
  }, [searchTerm, inventory]);

  if (loading)
    return <p style={{ textAlign: "center", padding: "20px" }}>Loading inventory...</p>;
  if (error)
    return (
      <p style={{ textAlign: "center", padding: "20px", color: "red" }}>{error}</p>
    );

  return (
    <div className="inventory-container">
      {/* Header + Search */}
      <div className="inventory-header">
        <h2 className="inventory-title">📦 Inventory Management</h2>
        <div className="search-wrapper">
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            placeholder="Search products or categories..."
          />
        </div>
      </div>

      <p className="inventory-subtitle">Track and manage your product stock levels easily.</p>

      <div className="table-wrapper">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td className="product-name">{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.stock}</td>
                  <td>₹{item.price.toFixed(2)}</td>
                  <td
                    className={`status ${
                      item.stock === 0
                        ? "out-of-stock"
                        : item.stock < 10
                        ? "low-stock"
                        : "in-stock"
                    }`}
                  >
                    {item.stock === 0
                      ? "Out of Stock"
                      : item.stock < 10
                      ? "Low Stock"
                      : "In Stock"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                  No matching results.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Inventory;
