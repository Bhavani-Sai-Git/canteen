import { useRef } from 'react';
import DietMark from '../components/DietMark.jsx';
import Icon from '../components/Icon.jsx';
import { categoryPhotos } from '../components/photos.js';
import Stepper from '../components/Stepper.jsx';
import { formatCount, formatPrice, hasPrice } from '../order.js';

export default function CartScreen({ order, customer, error, onNameChange, onChange, onClear, onSubmit, onNavigate }) {
  const nameRef = useRef(null);
  const headingRef = useRef(null);

  function submit(event) {
    event.preventDefault();
    if (!onSubmit() && order.count && !customer.trim()) nameRef.current?.focus();
  }

  function change(item, step) {
    // Removing the last of a dish removes its row, so keep focus on the page.
    if (step < 0 && item.quantity === 1) headingRef.current?.focus({ preventScroll: true });
    onChange(item, step);
  }

  if (!order.count) {
    return (
      <>
        <header className="screen-head">
          <p className="eyebrow eyebrow--dark"><Icon name="bag" size={16} /> Your order</p>
          <h1 tabIndex={-1}>Your order</h1>
        </header>
        <div className="empty">
          <span className="empty__bowl" aria-hidden="true">
            <span className="steam steam--1" /><span className="steam steam--2" /><span className="steam steam--3" />
            <Icon name="bowl" size={56} />
          </span>
          <strong>Your order is empty</strong>
          <p>Add a dish from the menu to get started.</p>
          <button type="button" className="btn btn--primary" onClick={() => onNavigate('menu')}>Browse the menu <Icon name="arrow" size={18} /></button>
        </div>
      </>
    );
  }

  return (
    <>
      <header className="screen-head screen-head--row">
        <div>
          <p className="eyebrow eyebrow--dark"><Icon name="bag" size={16} /> Review &amp; confirm</p>
          <h1 tabIndex={-1}>Your order</h1>
        </div>
        <button type="button" className="btn btn--ghost" onClick={onClear}><Icon name="trash" size={18} /> Clear all</button>
      </header>

      <div className="checkout">
        <section className="panel cart-lines" aria-labelledby="cart-items-title">
          <div className="panel__head">
            <h2 id="cart-items-title" ref={headingRef} tabIndex={-1}>Dishes</h2>
            <span className="count-pill" key={order.count}>{formatCount(order.count)}</span>
          </div>
          <ul role="list">
            {order.lines.map((line, index) => (
              <li key={line.id} className="cart-line" style={{ '--i': index }}>
                <img src={categoryPhotos[line.category]} alt="" width="64" height="64" />
                <div className="cart-line__info">
                  <div className="dish__title"><DietMark diet={line.diet} /><h3>{line.name}</h3></div>
                  <span className="cart-line__each">{hasPrice(line.price) ? `${formatPrice(line.price)} each` : 'Price on request'}</span>
                </div>
                <div className="cart-line__end">
                  <Stepper item={line} quantity={line.quantity} onChange={change} compact />
                  {hasPrice(line.price) && <strong className="cart-line__total" key={line.quantity}>{formatPrice(line.price * line.quantity)}</strong>}
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn--soft cart-lines__more" onClick={() => onNavigate('menu')}><Icon name="plus" size={18} /> Add more dishes</button>
        </section>

        <section className="panel checkout__panel" aria-labelledby="checkout-title">
          <h2 id="checkout-title">Order card</h2>
          <p className="panel__lead">You&rsquo;ll get a card with a reference ID to show the store manager.</p>

          <dl className="bill">
            <div><dt>Items</dt><dd>{order.count}</dd></div>
            {order.total === null
              ? <div className="bill__note"><dt className="sr-only">Total</dt><dd>Ask the store manager for the total. Some dishes have no listed price.</dd></div>
              : <div className="bill__total"><dt>Total</dt><dd key={order.total}>{formatPrice(order.total)}</dd></div>}
          </dl>

          <form className="order-form" noValidate onSubmit={submit}>
            <label htmlFor="customer-name">Your name</label>
            <div className={`field${error?.field === 'name' ? ' field--error' : ''}`}>
              <Icon name="user" size={18} />
              <input
                id="customer-name"
                name="customer-name"
                ref={nameRef}
                value={customer}
                onChange={event => onNameChange(event.target.value)}
                autoComplete="name"
                placeholder="Enter your name"
                required
                maxLength={60}
                aria-invalid={error?.field === 'name' || undefined}
                aria-describedby={error?.field === 'name' ? 'order-error' : undefined}
              />
            </div>
            <div id="order-error" className="order-error" role="alert">{error?.message}</div>
            <button type="submit" className="btn btn--primary btn--lg btn--block">
              Create order card <Icon name="arrow" size={18} />
            </button>
          </form>
          <p className="panel__hint"><Icon name="ticket" size={16} /> Pay and collect at the canteen counter.</p>
        </section>
      </div>
    </>
  );
}
