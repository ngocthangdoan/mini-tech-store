import 'dotenv/config';
import express from "express";
import cors from "cors";
import * as path from "path"; //
import { connectDB } from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import deliveryRoutes from "./routes/deliveryRoutes.js";
import cartItemRoutes from "./routes/cartRoutes.js";
import cartSummaryRoutes from "./routes/cartSummaryRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

// using this 3-lines if using ES Modules ("type": "module" in package.json)
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "dist")));

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect DB: ", error);
    process.exit(1);
  }
}

startServer();

app.use("/api/products", productRoutes);
app.use("/api/delivery-options", deliveryRoutes);
app.use("/api/cart-items", cartItemRoutes);
app.use("/api/cart-summary", cartSummaryRoutes);
app.use("/api/orders", orderRoutes );

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

