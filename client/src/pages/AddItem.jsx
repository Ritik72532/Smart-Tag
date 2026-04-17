import { useState } from "react";
import API from "../services/api";

export default function AddItem() {
  const [form, setForm] = useState({
    itemName: "",
    category: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    // backend ke route ko hit karega aur data save ho jayega 
    const res = await API.post("/items", form, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("Item Created!");
    console.log(res.data);
  };

  return (
    <div className="p-6">
      <form onSubmit={handleSubmit}>
        <input placeholder="Item Name" onChange={(e)=>setForm({...form,itemName:e.target.value})}/>
        <input placeholder="Category" onChange={(e)=>setForm({...form,category:e.target.value})}/>
        <textarea placeholder="Description" onChange={(e)=>setForm({...form,description:e.target.value})}/>
        <button>Create Item</button>
      </form>
    </div>
  );
}