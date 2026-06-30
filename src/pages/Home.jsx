import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-eyebrow">New arrivals — Spring catalog</div>
          <h1>Considered objects for everyday use.</h1>
          <p>
            A small, deliberately edited catalog of well-made goods — tech,
            home, and accessories chosen for how they hold up, not how they
            photograph.
          </p>
          <Link to="/products" className="btn">
            Browse the shop →
          </Link>
        </div>
      </section>

      <div className="container">
        <div className="section-head">
          <h2>
            <span className="index">01</span> Featured
          </h2>
          <Link to="/products" className="btn btn-outline">
            View all products
          </Link>
        </div>
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}
