import React, { useState, useEffect } from "react";
import "./Inventory.css";

function Inventory() {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    const sampleData = [
      {
        id: 1,
        name: "Ajith Kumar Racing Motorsport Fan Hoodie",
        category: "Limited Editions",
        stock: 10,
        price: 999.0,
      },
      {
        id: 2,
        name: "Tiger Marley Classic Black T-Shirt",
        category: "Casual Wear",
        stock: 25,
        price: 799.0,
      },
      {
        id: 3,
        name: "Vintage Denim Jacket",
        category: "Outerwear",
        stock: 5,
        price: 2499.0,
      },
      {
        id: 4,
        name: "Cotton Crew Neck Sweatshirt",
        category: "Winter Collection",
        stock: 15,
        price: 1299.0,
      },
      {
        id: 5,
        name: "Limited Edition Racing Cap",
        category: "Accessories",
        stock: 3,
        price: 499.0,
      },
    ];

    setInventory(sampleData);
  }, []);

  return (
    <div className="inventory-container">
      <h2>📦 Inventory Management</h2>
      <p className="inventory-subtitle">
        Track and manage your product stock levels easily.
      </p>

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
          {inventory.length > 0 ? (
            inventory.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td className="product-name">{item.name}</td>
                <td>{item.category}</td>
                <td>{item.stock}</td>
                <td>₹{item.price.toFixed(2)}</td>
                <td
                  className={
                    item.stock > 10
                      ? "status in-stock"
                      : item.stock > 5
                      ? "status medium-stock"
                      : "status low-stock"
                  }
                >
                  {item.stock > 10
                    ? "In Stock"
                    : item.stock > 5
                    ? "Moderate"
                    : "Low Stock"}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                No inventory data available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Inventory;
