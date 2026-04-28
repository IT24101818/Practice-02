const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Item = mongoose.model("Item", {
  name: String,
  price: Number,
  category: String
});

app.post("/api/items", async (req,res)=>{
  const item = new Item(req.body);
  await item.save();
  res.json(item);
});

app.get("/api/items", async (req,res)=>{
  const items = await Item.find();
  res.json(items);
});

app.listen(process.env.PORT, ()=>{
  console.log("Server running on port " + process.env.PORT);
});
