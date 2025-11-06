import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/products";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    rate: "",
    sku: "",
    description: ""
  });

  const fetchProducts = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setProducts(data);
  };

  const addProduct = async () => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    alert("✅ Added product");
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Zoho Inventory - Product Management</h1>

      <h2>Add Product</h2>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} /><br/>
      <input placeholder="Rate" type="number" onChange={e => setForm({ ...form, rate: e.target.value })} /><br/>
      <input placeholder="SKU" onChange={e => setForm({ ...form, sku: e.target.value })} /><br/>
      <input placeholder="Description" onChange={e => setForm({ ...form, description: e.target.value })} /><br/>

      <button onClick={addProduct}>Add Product</button>

      <h2>Products</h2>
      <table border="1" style={{ width: "100%", marginTop: 20 }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Rate</th>
            <th>SKU</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, i) => (
            <tr key={i}>
              <td>{p.name}</td>
              <td>{p.rate}</td>
              <td>{p.sku}</td>
              <td>{p.description}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
