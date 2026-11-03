import { useState } from "react";
import { rupees } from "../api.js";

export default function ProductGrid({ products, failed, onAdd }) {
  const [category, setCategory] = useState("All");

  if (failed) return <p className="error">Products service is not reachable.</p>;
  if (!products) return <p className="muted">Loading products…</p>;

  const categories = ["All", ...new Set(products.map(p => p.category))];
  const visible = products.filter(p => category === "All" || p.category === category);

  return (
    <section>
      <div className="section-head">
        <h2>Products</h2>
        <div className="filters">
          {categories.map(c => (
            <button key={c} className={c === category ? "active" : ""} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid">
        {visible.map(p => (
          <article className="card" key={p.id}>
            <div className="icon">{p.icon}</div>
            <span className="category">{p.category}</span>
            <h3>{p.name}</h3>
            <p className="desc">{p.description}</p>
            <div className="row">
              <span className="price">{rupees(p.price)}</span>
              <span className={`stock ${p.stock > 0 ? "in" : "out"}`}>
                {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
              </span>
            </div>
            <button disabled={p.stock === 0} onClick={onAdd}>Add to cart</button>
          </article>
        ))}
      </div>
    </section>
  );
}
