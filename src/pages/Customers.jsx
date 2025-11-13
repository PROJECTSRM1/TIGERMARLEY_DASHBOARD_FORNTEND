import React, { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar"; // ✅ Import reusable component
import "./Customers.css";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/Customer/list");
        setCustomers(res.data);
        setFilteredData(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching customers:", err);
        setError("Failed to load customers. Please try again later.");
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  // 🔍 Filter customers by search input
  useEffect(() => {
    const results = customers.filter(
      (customer) =>
        customer.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.mobile.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(results);
  }, [searchTerm, customers]);

  if (loading) {
    return (
      <div className="customers-page">
        <p>Loading customers...</p>
      </div>
    );
  }

  if (error) {
    return <div className="customers-page error">{error}</div>;
  }

  return (
    <div className="customers-page">
      {/* Header + Search container */}
      <div className="header-search-container">
        <h2 className="customers-title">👥 Customer List</h2>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          placeholder="Search by name, email, or mobile..."
        />
      </div>

      {/* Table wrapper for horizontal scrolling on small screens */}
      <div className="table-wrapper">
        <table className="customers-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Order Count</th>
              <th>Join Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.customerName}</td>
                  <td>{customer.email}</td>
                  <td>{customer.mobile}</td>
                  <td>{customer.orderCount}</td>
                  <td>{new Date(customer.joinDate).toLocaleDateString()}</td>
                  <td>
                    <span
                      className={`status ${customer.isActive ? "active" : "inactive"}`}
                    >
                      {customer.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                  No matching customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;
