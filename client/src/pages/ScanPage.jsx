import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function ScanPage() {
  const { code } = useParams();
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    API.get(`/scan/${code}`).then((res) => setData(res.data));
  }, [code]);

  const sendMessage = async () => {
    await API.post(`/contact/${code}`, { message });
    alert("Message sent!");
    setMessage("");
  };

  if (!data) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">{data.itemName}</h1>
      <p>{data.description}</p>
      <p>Owner: {data.owner.name}</p>
      <p>Email: {data.owner.email}</p>

      {/* 🔥 CONTACT FORM */}
      <div className="mt-4">
        <textarea
          placeholder="Write message..."
          className="border p-2 w-full"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          onClick={sendMessage}
          className="bg-green-500 text-white p-2 mt-2"
        >
          Send Message
        </button>
      </div>
    </div>
  );
}