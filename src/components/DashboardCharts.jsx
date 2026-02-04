import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";

const COLORS = ["#4f46e5", "#16a34a", "#ef4444"];

function DashboardCharts({ stats }) {

  const barData = [
    { name: "Total", value: stats.totalBooks || 0 },
    { name: "Available", value: stats.availableBooks || 0 },
    { name: "Issued", value: stats.issuedBooks || 0 },
  ];

  const pieData = [
    { name: "Available", value: stats.availableBooks || 0 },
    { name: "Issued", value: stats.issuedBooks || 0 },
  ];

  return (
    <div style={{ display: "flex", gap: "40px", flexWrap: "wrap", margin: "30px 0" }}>

      <div style={{ width: "400px", height: "300px" }}>
        <h3>Books Overview</h3>
        <ResponsiveContainer>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ width: "350px", height: "300px" }}>
        <h3>Issued vs Available</h3>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={pieData} dataKey="value" outerRadius={100} label>
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default DashboardCharts;
