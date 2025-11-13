import React, { useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./Analytics.css";

function Analytics() {
  // 🧭 Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const analyticsData = [
    { title: "Total Sales", value: "₹4,50,000", change: "+12%", trend: "up" },
    { title: "Total Orders", value: "1,280", change: "+8%", trend: "up" },
    { title: "Total Customers", value: "940", change: "+5%", trend: "up" },
    { title: "Returned Orders", value: "45", change: "-3%", trend: "down" },
  ];

  const salesOverview = [
    { month: "Jan", sales: 35000 },
    { month: "Feb", sales: 42000 },
    { month: "Mar", sales: 50000 },
    { month: "Apr", sales: 48000 },
    { month: "May", sales: 62000 },
    { month: "Jun", sales: 58000 },
  ];

  return (
    <div className="analytics-page">
      <h1>Business Analytics Overview</h1>
      <p>Track key business metrics and insights below.</p>

      <div className="analytics-cards">
        {analyticsData.map((data, index) => (
          <div className="analytics-card" key={index}>
            <h3>{data.title}</h3>
            <p className="value">{data.value}</p>
            <p className={`change ${data.trend}`}>
              {data.trend === "up" ? "▲" : "▼"} {data.change}
            </p>
          </div>
        ))}
      </div>

      <div className="chart-container">
        <h2>Sales Overview (Jan - Jun 2025)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesOverview} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              formatter={(value) => [`₹${value.toLocaleString()}`, "Sales"]}
              cursor={{ fill: "rgba(255, 81, 47, 0.1)" }}
            />
            <Bar dataKey="sales" fill="url(#colorSales)" radius={[8, 8, 0, 0]} />
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff512f" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#dd2476" stopOpacity={0.9} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;
