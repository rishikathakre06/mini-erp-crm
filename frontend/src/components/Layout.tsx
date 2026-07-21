import { Link, Outlet, useNavigate } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <div
        style={{
          width: "220px",
          background: "#1e293b",
          color: "white",
          padding: "20px",
        }}
      >
        <h2>Mini ERP</h2>

        <p><Link style={{ color: "white" }} to="/dashboard">Dashboard</Link></p>
        <p><Link style={{ color: "white" }} to="/customers">Customers</Link></p>
        <p><Link style={{ color: "white" }} to="/products">Products</Link></p>
        <p><Link style={{ color: "white" }} to="/challans">Challans</Link></p>

        <button
          onClick={logout}
          style={{
            marginTop: 20,
            width: "100%",
            padding: 10,
          }}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          flex: 1,
          padding: 30,
          background: "#f3f4f6",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;