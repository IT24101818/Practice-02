import React, { useState, useEffect } from "https://cdn.skypack.dev/react";
import ReactDOM from "https://cdn.skypack.dev/react-dom";

function App(){
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({name:"", price:""});

  const fetchItems = async ()=>{
    const res = await fetch("http://localhost:5000/api/items");
    const data = await res.json();
    setItems(data);
  };

  useEffect(()=>{ fetchItems(); },[]);

  const handleChange = (e)=>{
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = async ()=>{
    await fetch("http://localhost:5000/api/items",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify(form)
    });
    fetchItems();
  };

  return (
    <div>
      <h1>Add Item</h1>
      <input name="name" placeholder="Name" onChange={handleChange}/>
      <input name="price" placeholder="Price" onChange={handleChange}/>
      <button onClick={handleSubmit}>Add</button>

      <h2>Items</h2>
      {items.map(i=>(
        <div key={i._id}>
          <p>{i.name}</p>
          <p>{i.price}</p>
        </div>
      ))}
    </div>
  );
}

ReactDOM.render(<App/>, document.getElementById("root"));
