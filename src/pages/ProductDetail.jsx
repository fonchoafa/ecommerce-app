import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { products } from "../data/products";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const product = products.find((p) => p.id === id);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="container empty-state">
        <h2>Product not found</h2>
        <p>That item may have been removed from the catalog.</p>
        <Link to="/products" className="btn">
          Back to shop
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      dispatch(addToCart(product));
    }
    navigate("/cart");
  };

  return (
    <div className="container">
      <div className="breadcrumb">
        <Link to="/products">Shop</Link> / {product.category} / {product.name}
      </div>

      <div className="detail-grid">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="rating">
            <span className="stars">★ {product.rating}</span>
            <span>· {product.stock} in stock</span>
          </div>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          <p className="detail-desc">{product.description}</p>

          <div className="qty-stepper">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))}>
              +
            </button>
          </div>

          <button className="btn btn-block" onClick={handleAdd}>
            Add {qty > 1 ? `${qty} ` : ""}to cart
          </button>
        </div>
      </div>
    </div>
  );
}
