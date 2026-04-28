import { useState, useEffect } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const fetchItems = async () => {
    const res = await fetch("http://localhost:5000/api/items");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async () => {
    if (!name || !price || !category) return alert("Fill all fields");

    await fetch("http://localhost:5000/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        price: Number(price),
        category
      })
    });

    setName("");
    setPrice("");
    setCategory("");

    fetchItems();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Item</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <br />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <br />

      <button onClick={addItem}>Add</button>

      <h2>Items</h2>

      {items.map((item) => (
        <div
          key={item._id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px"
          }}
        >
          <p><b>Name:</b> {item.name}</p>
          <p><b>Price:</b> {item.price}</p>
          <p><b>Category:</b> {item.category}</p>
        </div>
      ))}
    </div>
  );
}

export default App;