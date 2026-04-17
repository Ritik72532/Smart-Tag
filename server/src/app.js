import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import itemRoutes from "./routes/item.routes.js";
import scanRoutes from "./routes/scan.routes.js";
import contactRoutes from "./routes/contact.routes.js";


const app = express();
app.use(cors({
  origin: "*"
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running...");
});
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/scan", scanRoutes);
app.use("/api/contact", contactRoutes);
export default app;