import { useEffect, useState } from "react";
import api from "../services/api";

type Product = {
  id: string;
  name: string;
  sku: string;
  unitPrice: number;
  currentStock: number;
};

function Products() {
  const [products, setProducts] = useState<Product[]>([]);

  const loadProducts = async () => {
    const res = await api.get<Product[]>("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>Products</h1>
      <div style={{ marginBottom: 20 }}>
  <input
    placeholder="Search Product..."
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
            <th>SKU</th>
            <th>Price</th>
            <th>Stock</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.sku}</td>
              <td>{product.unitPrice}</td>
              <td>{product.currentStock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;