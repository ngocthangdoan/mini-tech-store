import { ProductsCard } from './ProdutsCard.jsx';
import './ListCard.css';

export function ListCard({products, setCart}) {
  return (
    <>
      <div className="products-container">
      {products.map(product => (
        <ProductsCard key={product._id} product={product} setCart={setCart} />
      ))}
      </div>
    </>
  )
}