function Inventory() {
  return (
    <div>
      <h1>Inventory</h1>

      <h3>Stock Management Module</h3>

      <p>Current Stock Available</p>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Current Stock</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Laptop</td>
            <td>10</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Inventory;