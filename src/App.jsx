import { useEffect, useState } from "react";
import { fetchService } from "./api.js";
import ProductGrid from "./components/ProductGrid.jsx";
import OrdersTable from "./components/OrdersTable.jsx";
import ServiceStatus from "./components/ServiceStatus.jsx";

const SERVICES = ["products", "orders", "users"];

export default function App() {
  const [data, setData] = useState({ products: null, orders: null, users: [] });
  const [health, setHealth] = useState({});
  const [cart, setCart] = useState(0);

  useEffect(() => {
    for (const name of SERVICES) {
      fetchService(name)
        .then(body => {
          setData(d => ({ ...d, [name]: body[name] }));
          setHealth(h => ({ ...h, [name]: { up: true, by: body.served_by, version: body.version } }));
        })
        .catch(err => setHealth(h => ({ ...h, [name]: { up: false, error: err.message } })));
    }
  }, []);

  return (
    <>
      <header className="topbar">
        <div className="brand">🛍️ ShopLite</div>
        <div className="cart">Cart {cart}</div>
      </header>

      <main>
        <section className="hero">
          <h1>Everyday essentials, delivered fast</h1>
          <p>Product data comes live from the products service.</p>
        </section>

        <ProductGrid
          products={data.products}
          failed={health.products?.up === false}
          onAdd={() => setCart(c => c + 1)}
        />

        <OrdersTable
          orders={data.orders}
          products={data.products || []}
          users={data.users || []}
          failed={health.orders?.up === false}
        />
      </main>

      <footer>
        <ServiceStatus services={SERVICES} health={health} />
        <div className="muted">ShopLite frontend v1</div>
      </footer>
    </>
  );
}
