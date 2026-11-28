import { Header } from "../components/Header.jsx";
import axios from "axios";
import { useState, useEffect } from "react";
import { ListCard } from "./ListCard.jsx";
import { useSearchParams } from "react-router-dom";
import './HomePage.css';

export function HomePage({cart, setCart}) {
const [products, setProducts] = useState([]);

  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  useEffect(() => {
    axios.get(`/api/products/?search=${search}`).then((response) => {
      setProducts(response.data);
    });
  }, [search]);

  return (
    <div className="ecommerce-main">
      <Header cart={cart} />
      <ListCard products={products} setCart={setCart} />
    </div>
  );
}
