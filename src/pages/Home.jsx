import "../styles.css";
import { useEffect, useState } from "react";
import DashboardCharts from "../components/DashboardCharts";

function Home() {
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState({});

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [quantity, setQuantity] = useState("");
const [darkMode, setDarkMode] = useState(
  localStorage.getItem("darkMode") === "true"
);
const toggleDarkMode = () => {
  const newMode = !darkMode;
  setDarkMode(newMode);
  localStorage.setItem("darkMode", newMode);
};
useEffect(() => {
  if (darkMode) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}, [darkMode]);


  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const fetchBooks = () => {
    fetch("http://localhost:5000/books")
      .then(res => res.json())
      .then(data => setBooks(data));
  };

  const fetchStats = () => {
    fetch("http://localhost:5000/books/stats")
      .then(res => res.json())
      .then(data => setStats(data));
  };

  const addBook = async () => {
    const res = await fetch("http://localhost:5000/books/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, author, quantity })
    });

    const data = await res.json();
    alert(data.message);

    setTitle("");
    setAuthor("");
    setQuantity("");

    fetchBooks();
    fetchStats();
  };

  const deleteBook = async (id) => {
    const confirmDelete = window.confirm("Delete this book?");
    if (!confirmDelete) return;

    const res = await fetch(`http://localhost:5000/books/delete/${id}`, {
      method: "DELETE"
    });

    const data = await res.json();
    alert(data.message);

    fetchBooks();
    fetchStats();
  };

  const editBook = async (id, currentQty) => {
    const newQty = prompt("Enter new quantity:", currentQty);
    if (!newQty) return;

    const res = await fetch(`http://localhost:5000/books/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: newQty })
    });

    const data = await res.json();
    alert(data.message);

    fetchBooks();
    fetchStats();
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  useEffect(() => {
    fetchBooks();
    fetchStats();
  }, []);

  const issueBook = async (bookId) => {
    const res = await fetch("http://localhost:5000/issue/issue", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: token
      },
      body: JSON.stringify({
        user_id: user.id,
        book_id: bookId
      })
    });

    const data = await res.json();
    alert(data.message);
    fetchBooks();
    fetchStats();
  };

  const returnBook = async () => {
    const issueId = prompt("Enter Issue ID:");
    if (!issueId) return;

    const res = await fetch("http://localhost:5000/issue/return", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: token
      },
      body: JSON.stringify({ issue_id: issueId })
    });

    const data = await res.json();
    alert(`Returned! Fine: ₹${data.fine}`);
    fetchBooks();
    fetchStats();
  };

  return (
<div className="container">
      <div className="header">
        
        <h3>Welcome, {user.name} 👋</h3>
        <button className="logout" onClick={logout}>Logout</button>
        <button onClick={toggleDarkMode}>
  {darkMode ? "☀ Light" : "🌙 Dark"}
</button>

        {user.role === "admin" && (
  <button onClick={() => window.location.href="/history"}>
    View History
  </button>
)}

      </div>

   {/* 📊 Dashboard Stats */}
<div
  style={{
    display: "flex",
    gap: "15px",
    margin: "20px 0",
    flexWrap: "wrap"
  }}
>
  <div className="card">📚 Total Books: {stats.totalBooks}</div>
  <div className="card">📦 Available: {stats.availableBooks}</div>
  <div className="card">📖 Issued: {stats.issuedBooks}</div>
  <div className="card">👥 Users: {stats.totalUsers}</div>
</div>

{/* 📈 Charts Section */}
<DashboardCharts stats={stats} />

      {/* 👑 ADMIN ADD PANEL */}
      {user.role === "admin" && (
        <div className="card" style={{ marginBottom: "20px" }}>
          <h3>Add New Book (Admin)</h3>

          <div className="admin-form">
            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              placeholder="Author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />

            <input
              type="number"
              placeholder="Quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />

            <button onClick={addBook}>Add Book</button>
          </div>
        </div>
      )}

      <button className="return-btn" onClick={returnBook}>
        Return Book
      </button>

      <h2>Library Books 📚</h2>

      {books.map(book => (
        <div key={book.id} className="card">
          <h3>{book.title}</h3>
          <p>Author: {book.author}</p>
          <p>Available: {book.available}</p>

          <button
            disabled={book.available === 0}
            onClick={() => issueBook(book.id)}
          >
            Issue Book
          </button>

          {user.role === "admin" && (
            <>
              <button
                style={{ marginLeft: "10px", background: "#16a34a" }}
                onClick={() => editBook(book.id, book.quantity)}
              >
                Edit
              </button>

              <button
                style={{ marginLeft: "10px", background: "#dc2626" }}
                onClick={() => deleteBook(book.id)}
              >
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default Home;

