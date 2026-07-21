import { useEffect, useState } from "react";
import api from "../services/api";

type Challan = {
  id: string;
  challanNumber: string;
  totalQuantity: number;
  status: string;
  customer: {
    customerName: string;
  };
};

function Challans() {
  const [challans, setChallans] = useState<Challan[]>([]);

  const loadChallans = async () => {
    const res = await api.get<Challan[]>("/challans");
    setChallans(res.data);
  };

  useEffect(() => {
    void loadChallans();
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>Sales Challans</h1>
      <div style={{ marginBottom: 20 }}>
  <button
    style={{
      padding: 10,
      background: "green",
      color: "white",
      border: "none",
    }}
  >
    Create Challan
  </button>
</div>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Number</th>
            <th>Customer</th>
            <th>Quantity</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {challans.map((challan) => (
            <tr key={challan.id}>
              <td>{challan.challanNumber}</td>
              <td>{challan.customer.customerName}</td>
              <td>{challan.totalQuantity}</td>
              <td>{challan.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Challans;