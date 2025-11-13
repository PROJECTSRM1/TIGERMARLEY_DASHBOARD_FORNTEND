import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import "./Overview.css";

function Overview() {
  const summaryData = [
    { title: "Total Sales", value: "₹1,25,000", change: "+8%" },
    { title: "Orders", value: "845", change: "+5%" },
    { title: "Customers", value: "312", change: "+12%" },
    { title: "Revenue", value: "₹2,75,000", change: "+10%" },
  ];

  const salesData = [
    { day: "Mon", sales: 65000 },
    { day: "Tue", sales: 78000 },
    { day: "Wed", sales: 55000 },
    { day: "Thu", sales: 92000 },
    { day: "Fri", sales: 110000 },
    { day: "Sat", sales: 87000 },
    { day: "Sun", sales: 130000 },
  ];

  return (
    <div className="overview-page">
      <h1>Dashboard Overview</h1>
      <p>Welcome to Tiger Marley Admin Dashboard.</p>

      {/* Summary Cards */}
      <div className="summary-grid">
        {summaryData.map((item, i) => (
          <div className="summary-card" key={i}>
            <h3>{item.title}</h3>
            <h2>{item.value}</h2>
            <p className={item.change.startsWith("+") ? "positive" : "negative"}>
              {item.change} from last week
            </p>
          </div>
        ))}
      </div>

      {/* Bar Graph */}
      <div className="chart-container">
        <h3>📊 Weekly Sales Overview</h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart
            data={salesData}
            margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="day" />
            <YAxis tickFormatter={(value) => `₹${value / 1000}k`} />
            <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, "Sales"]} />
            <Legend />
            <Bar
              dataKey="sales"
              fill="url(#colorGradient)"
              radius={[10, 10, 0, 0]}
              barSize={50}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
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

export default Overview;
