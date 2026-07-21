import { useEffect, useState } from "react";
import api from "../services/api";

type Customer = {
  id: string;
  customerName: string;
  businessName: string;
  mobile: string;
  status: string;
};

function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  const loadCustomers = async () => {
    const res = await api.get<Customer[]>("/customers");
    setCustomers(res.data);
  };

  useEffect(() => {
    void loadCustomers();
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>Customers</h1>
      <div style={{ marginBottom: 20 }}>
  <input
    placeholder="Search Customer..."
    style={{
      padding: 10,
      width: 250,
    }}
  />
</div>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Business</th>
            <th>Mobile</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.customerName}</td>
              <td>{customer.businessName}</td>
              <td>{customer.mobile}</td>
              <td>{customer.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Customers;