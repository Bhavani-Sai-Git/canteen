import { useLayoutEffect, useRef, useState } from 'react';
import { formatCreated } from '../order.js';
import Icon from './Icon.jsx';
import OrderItems from './OrderItems.jsx';

const confetti = Array.from({ length: 22 }, (_, index) => index);

// Decorative bars drawn from the reference so each card looks distinct.
function Barcode({ value }) {
  const digits = value.replace(/[^0-9A-F]/g, '').split('').map(char => parseInt(char, 16));
  return (
    <div className="barcode" aria-hidden="true">
      {digits.flatMap((digit, index) => [
        <span key={`${index}a`} style={{ '--w': (digit % 3) + 1 }} />,
        <span key={`${index}b`} style={{ '--w': ((digit >> 2) % 2) + 1 }} />,
      ])}
    </div>
  );
}

export default function OrderCard({ storeName, order, celebrate, onClose }) {
  const dialog = useRef(null);
  const title = useRef(null);
  const [closing, setClosing] = useState(false);

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    title.current.focus({ preventScroll: true });
    return () => element.close();
  }, []);

  useLayoutEffect(() => {
    if (!closing) return;
    const element = dialog.current;
    const exit = element.getAnimations().find(animation => animation.animationName === 'card-out');

    function finish() {
      if (element.open) {
        element.close();
        onClose();
      }
    }

    if (exit) exit.finished.then(finish, finish);
    else finish();
  }, [closing, onClose]);

  const close = () => setClosing(true);
  const active = order.status === 'active';
  const created = new Date(order.created);

  return (
    <dialog
      ref={dialog}
      className={`order-card${closing ? ' order-card--closing' : ''}`}
      aria-labelledby="card-title"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === dialog.current) close(); }}
    >
      <article className="order-card__ticket">
        <header className="card-header">
          {celebrate && (
            <div className="burst" aria-hidden="true">
              {confetti.map(index => <span key={index} style={{ '--i': index }} />)}
            </div>
          )}
          <button className="card-close" type="button" aria-label="Close order card" onClick={close}><Icon name="close" size={20} /></button>
          <span className={`card-check${celebrate ? ' card-check--animate' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 52 52" width="52" height="52"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg>
          </span>
          <p className="card-header__store">{storeName}</p>
          <h2 id="card-title" ref={title} tabIndex={-1}>{celebrate ? 'Order card ready!' : 'Order card'}</h2>
          <p className="card-header__sub">{active ? 'Show this card to the store manager.' : 'This order was collected.'}</p>
        </header>

        <div className="card-notch" aria-hidden="true" />

        <div className="card-body">
          <div className="card-reference">
            <span>Reference ID</span>
            <strong>{order.reference}</strong>
            <Barcode value={order.reference} />
          </div>
          <dl className="card-meta">
            <div><dt>Customer</dt><dd>{order.customer}</dd></div>
            <div><dt>Created</dt><dd><time dateTime={order.created}>{formatCreated(created)}</time></dd></div>
          </dl>
          <div className="card-list-header" aria-hidden="true"><span>Dish</span><span>Qty</span></div>
          <OrderItems order={order} />
          <div className="card-instructions">
            <Icon name="ticket" size={18} />
            <p><strong>Pay and collect at the counter.</strong> This card is not sent automatically. Take a screenshot if you like.</p>
          </div>
          <button className="btn btn--primary btn--lg btn--block" type="button" onClick={close}>
            {celebrate ? <>Go to My orders <Icon name="arrow" size={18} /></> : 'Done'}
          </button>
        </div>
      </article>
    </dialog>
  );
}
