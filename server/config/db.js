import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI);
let db;

async function connectDB() {
  await client.connect();
  db = client.db(process.env.DB_NAME);
  await db.collection("cart").createIndex({productId: 1,})
  console.log("Database connected.");
}

function getDB() {
  return db;
}

export {connectDB, getDB}