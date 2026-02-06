export default function Sidebar({ setPage }) {
  return (
    <div
      style={{
        width: 220,
        background: "#222",
        color: "#fff",
        height: "100vh",
        padding: 15,
      }}
    >
      <h2 style={{ color: "#0ff" }}>Construction</h2>

      <button style={btn} onClick={() => setPage("projects")}>
        🏗 Projects
      </button>

      <button style={btn} onClick={() => setPage("clients")}>
        👤 Clients
      </button>

      <button style={btn} onClick={() => setPage("workers")}>
        👷 Workers
      </button>

      <button style={btn} onClick={() => setPage("attendance")}>
        📅 Attendance
      </button>

      <button style={btn} onClick={() => setPage("materials")}>
        🧱 Materials
      </button>

      <button style={btn} onClick={() => setPage("expenses")}>
        💰 Expenses
      </button>

      <button style={btn} onClick={() => setPage("reports")}>
        📊 Reports
      </button>
      <button onClick={() => setPage("reports")}>📊 Reports</button>

    </div>
  );
}

const btn = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  background: "#444",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  textAlign: "left",
  fontSize: "16px",
};
