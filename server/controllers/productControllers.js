import { getCollections } from "../models/collections.js";
import { ObjectId } from "mongodb";


const getProducts = async (req, res) => {
  const { products } = getCollections();
  try {
    const search = req.query.search;
    const category = req.query.category;
    const query = {};

    if (search) {
      query.name = {
        $regex: search,
        $options: "i", // case-insensitive
      };
    }

    if (category) {
      query.category = {
        $regex: `^${category}$`,
        $options: "i",
      };
    }

    const filteredProducts = await products.find(query).toArray();
    res.json(filteredProducts);
  } catch (erro) {
    console.error(error);
    res.status(500).json({ error: "Fialed to fetch products" });
  }
}

const getProductId = async (req, res) => {
  const { products } = getCollections();
  const productId = req.params.id;
  // console.log(productId);
  const product = await products.findOne({_id: new ObjectId(productId)});

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
}

export { getProductId, getProducts}