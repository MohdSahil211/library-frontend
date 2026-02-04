import "../styles.css";
import { useEffect, useState } from "react";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/issue/history")
      .then(res => res.json())
      .then(data => setHistory(data));
  }, []);

  return (
    <div className="container">
      <h2>Issue History 📜</h2>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>User</th>
            <th>Book</th>
            <th>Issue Date</th>
            <th>Return Date</th>
            <th>Fine</th>
          </tr>
        </thead>

        <tbody>
          {history.map((row, i) => (
            <tr key={i}>
              <td>{row.user}</td>
              <td>{row.book}</td>
              <td>{row.issue_date}</td>
              <td>{row.return_date || "Not Returned"}</td>
              <td>₹{row.fine || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default History;
