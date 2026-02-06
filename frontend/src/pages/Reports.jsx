import { useEffect, useState } from "react";
import axios from "../api/axios";

export default function Reports() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const loadSummary = async () => {
    try {
      const res = await axios.get("/reports/summary");
      setData(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load report");
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  if (error) return <h2>{error}</h2>;
  if (!data) return <h2>Loading report...</h2>;

  return (
    <div>
      <h1>📊 Business Report</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>

        <Card title="🏗️ Projects" value={data.projects} />
        <Card title="👥 Clients" value={data.clients} />
        <Card title="👷 Workers" value={data.workers} />
        <Card title="🧱 Material Stock Value" value={"₹ " + data.materialValue} />
        <Card title="💸 Total Expenses" value={"₹ " + data.totalExpense} />

      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{
      padding: 20,
      border: "1px solid #ccc",
      borderRadius: 8,
      fontSize: 20,
      textAlign: "center",
      background: "#f9f9f9"
    }}>
      <div>{title}</div>
      <b>{value}</b>
    </div>
  );
}
