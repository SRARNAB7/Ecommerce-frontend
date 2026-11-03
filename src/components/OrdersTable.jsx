import { rupees } from "../api.js";

export default function OrdersTable({ orders, products, users, failed }) {
  const userName = id => users.find(u => u.id === id)?.name ?? `User ${id}`;
  const product = id => products.find(p => p.id === id);

  let body;
  if (failed) {
    body = <tr><td colSpan="6" className="error">Orders service is not reachable.</td></tr>;
  } else if (!orders) {
    body = <tr><td colSpan="6" className="muted">Loading orders…</td></tr>;
  } else {
    body = orders.map(o => {
      const p = product(o.product_id);
      return (
        <tr key={o.id}>
          <td>#{o.id}</td>
          <td>{userName(o.user_id)}</td>
          <td>{p ? `${p.icon} ${p.name}` : `Product ${o.product_id}`}</td>
          <td>{o.quantity}</td>
          <td>{rupees(o.amount)}</td>
          <td><span className="pill">{o.status}</span></td>
        </tr>
      );
    });
  }

  return (
    <section>
      <h2>Recent orders</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Order</th><th>Customer</th><th>Product</th><th>Qty</th><th>Amount</th><th>Status</th></tr>
          </thead>
          <tbody>{body}</tbody>
        </table>
      </div>
    </section>
  );
}
