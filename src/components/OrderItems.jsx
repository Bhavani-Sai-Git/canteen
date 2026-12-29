import { formatPrice } from '../order.js';

export default function OrderItems({ order }) {
  return (
    <>
      <ul className="order-lines" aria-label="Selected dishes" role="list">
        {order.lines.map(({ id, name, quantity }) => (
          <li key={id}>
            <span>{name}</span>
            <strong><span className="sr-only">Quantity </span><span aria-hidden="true">×</span>{quantity}</strong>
          </li>
        ))}
      </ul>
      {order.total === null ? (
        <p className="price-note">Ask the store manager for the total. Some dishes have no listed price.</p>
      ) : (
        <div className="order-total">
          <span>Total</span>
          <strong>{formatPrice(order.total)}</strong>
        </div>
      )}
    </>
  );
}
