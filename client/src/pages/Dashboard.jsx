import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      const token = localStorage.getItem("token");

      const res = await API.get("/items", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setItems(res.data);
    };

    fetchItems();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Items</h1>

      <div className="grid grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item._id} className="border p-4 rounded shadow">
            <h2 className="font-semibold">{item.itemName}</h2>
            <p>{item.category}</p>

            {/* 🔥 QR CODE */}
            <img src={item.qrCode} alt="QR" className="w-32 mt-2" />
          </div>
        ))}
        <a href="/add-item" className="text-blue-500">+ Add Item</a>
      </div>
    </div>
  );
}