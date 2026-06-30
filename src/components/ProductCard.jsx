import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-thumb">
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <div className="product-row">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            className="icon-btn"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => dispatch(addToCart(product))}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
