import React, { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import "./SupportTickets.css";

function SupportTickets() {
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getRandomStatus = () => {
    const statuses = ["Open", "In Progress", "Pending", "Resolved"];
    return statuses[Math.floor(Math.random() * statuses.length)];
  };

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/SupportTickets/list"
        );
        const data = response.data.map((t) => ({
          id: t.id,
          customer: t.customerName,
          product: t.productName,
          subject: t.subjectName,
          description: t.description,
          createdAt: t.createdDate,
          status: getRandomStatus(),
        }));

        setTickets(data);
        setFilteredTickets(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching tickets:", err);
        setError("Failed to load support tickets.");
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  // Filter tickets whenever searchQuery or tickets change
  useEffect(() => {
    const filtered = tickets.filter((t) => {
      const customer = (t.customer || "").toLowerCase();
      const product = (t.product || "").toLowerCase();
      const subject = (t.subject || "").toLowerCase();
      const status = (t.status || "").toLowerCase();
      const query = searchQuery.toLowerCase();

      return (
        customer.includes(query) ||
        product.includes(query) ||
        subject.includes(query) ||
        status.includes(query)
      );
    });

    setFilteredTickets(filtered);
  }, [searchQuery, tickets]);

  if (loading)
    return <p style={{ textAlign: "center", padding: "20px" }}>Loading support tickets...</p>;

  if (error)
    return <p style={{ textAlign: "center", padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div className="tickets-container">
      {/* Header + Search */}
      <div className="tickets-header">
        <h2 className="tickets-title">🎫 Support Tickets</h2>
        <div className="search-wrapper">
          <SearchBar
            searchTerm={searchQuery}
            setSearchTerm={setSearchQuery}
            placeholder="Search tickets..."
          />
        </div>
      </div>

      <p className="tickets-subtitle">
        Manage and resolve customer issues efficiently.
      </p>

      <div className="table-wrapper">
        <table className="tickets-table">
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Date Created</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.length > 0 ? (
              filteredTickets.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.customer}</td>
                  <td>{t.product}</td>
                  <td className="ticket-subject">{t.subject}</td>
                  <td className={`status ${t.status.toLowerCase().replace(/\s/g, "-")}`}>
                    {t.status}
                  </td>
                  <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                  No support tickets available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SupportTickets;
