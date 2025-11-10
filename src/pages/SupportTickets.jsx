import React, { useEffect, useState } from "react";
import axios from "axios";
import "./SupportTickets.css";

function SupportTickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const sampleData = [
      { id: 101, customer: "Priya Sharma", subject: "Order not received", status: "Open", createdAt: "2025-11-05T10:30:00" },
      { id: 102, customer: "Aman Verma", subject: "Product damaged", status: "Pending", createdAt: "2025-11-06T12:15:00" },
      { id: 103, customer: "Sneha Reddy", subject: "Request refund", status: "Resolved", createdAt: "2025-11-06T14:45:00" },
      { id: 104, customer: "Kalyan Kurma", subject: "Wrong item delivered", status: "Open", createdAt: "2025-11-07T09:20:00" }
    ];

    setTickets(sampleData);

    // Uncomment below for real API
    // axios.get("http://localhost:5000/api/tickets")
    //      .then(res => setTickets(res.data))
    //      .catch(err => console.error("Error fetching tickets:", err));
  }, []);

  return (
    <div className="tickets-container">
      <h2>🎫 Support Tickets</h2>
      <p className="tickets-subtitle">
        Manage and resolve customer issues efficiently.
      </p>

      <table className="tickets-table">
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Customer</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Date Created</th>
          </tr>
        </thead>
        <tbody>
          {tickets.length > 0 ? (
            tickets.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.customer}</td>
                <td className="ticket-subject">{t.subject}</td>
                <td
                  className={`status ${
                    t.status === "Open"
                      ? "open"
                      : t.status === "Resolved"
                      ? "resolved"
                      : "pending"
                  }`}
                >
                  {t.status}
                </td>
                <td>{new Date(t.createdAt).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                No support tickets available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SupportTickets;
