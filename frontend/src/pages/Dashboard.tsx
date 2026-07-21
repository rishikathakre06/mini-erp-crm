import { Link } from "react-router-dom";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div>
      <h1>Mini ERP Dashboard</h1>

      <h3>Welcome, {user.name}</h3>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            width: "220px",
            padding: "20px",
            background: "#2563eb",
            color: "white",
            borderRadius: "10px",
          }}
        >
          <h2>Customers</h2>
          <p>Manage Customers</p>
          <Link style={{ color: "white" }} to="/customers">
            Open →
          </Link>
        </div>

        <div
          style={{
            width: "220px",
            padding: "20px",
            background: "#16a34a",
            color: "white",
            borderRadius: "10px",
          }}
        >
          <h2>Products</h2>
          <p>Manage Products</p>
          <Link style={{ color: "white" }} to="/products">
            Open →
          </Link>
        </div>

        <div
          style={{
            width: "220px",
            padding: "20px",
            background: "#ea580c",
            color: "white",
            borderRadius: "10px",
          }}
        >
          <h2>Challans</h2>
          <p>Sales Challans</p>
          <Link style={{ color: "white" }} to="/challans">
            Open →
          </Link>
        </div>

        <div
          style={{
            width: "220px",
            padding: "20px",
            background: "#7c3aed",
            color: "white",
            borderRadius: "10px",
          }}
        >
          <h2>Inventory</h2>
          <p>Stock Management</p>
          <Link style={{ color: "white" }} to="/inventory">
            Open →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;