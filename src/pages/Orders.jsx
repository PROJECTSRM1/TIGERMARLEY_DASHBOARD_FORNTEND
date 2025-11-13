import React, { useEffect, useState } from "react";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    fetch("http://localhost:5000/api/orders")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch orders from backend");
        return response.json();
      })
      .then((data) => {
        setOrders(data);
        setFilteredOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching orders:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 🪙 Format currency
  const formatRupee = (value) => {
    if (!value) return "₹0";
    const cleanValue = value.toString().replace(/₹|,/g, "").trim();
    return `₹${Number(cleanValue).toLocaleString("en-IN")}`;
  };

  // 🔍 Handle search
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = orders.filter((order) => {
      const customer = (order.customerName || order.customer || "").toLowerCase();
      const product = (order.productName || order.product || "").toLowerCase();
      const status = (order.status || "").toLowerCase();
      return (
        customer.includes(query) ||
        product.includes(query) ||
        status.includes(query)
      );
    });

    setFilteredOrders(filtered);
  };

  if (loading) {
    return (
      <div className="orders-page">
        <p>Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page error">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="orders-page">
      {/* Header + Search */}
      <div className="orders-header">
        <h1 className="page-title">📦 Orders Management</h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </div>

      <p className="orders-subtitle">Here is a summary of recent customer orders.</p>

      {/* Orders Table */}
      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customerName || order.customer}</td>
                  <td>{order.productName || order.product}</td>
                  <td>{order.quantity}</td>
                  <td>{formatRupee(order.totalAmount || order.total)}</td>
                  <td className={`status ${order.status?.toLowerCase()}`}>
                    {order.status}
                  </td>
                  <td>{order.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-data">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
