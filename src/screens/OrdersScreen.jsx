import { useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { categoryPhotos } from '../components/photos.js';
import { formatCount, formatPrice, formatWhen } from '../order.js';

function SavedOrder({ order, index, onShowCard, onCollected, onRemove, onReorder }) {
  const active = order.status === 'active';
  const photos = [...new Set(order.lines.map(line => categoryPhotos[line.category]).filter(Boolean))];

  return (
    <li className={`ticket${active ? ' ticket--active' : ''}`} style={{ '--i': index }}>
      <div className="ticket__top">
        <div className="ticket__photos" aria-hidden="true">
          {photos.map(photo => <img key={photo} src={photo} alt="" width="44" height="44" />)}
        </div>
        <div className="ticket__id">
          <span>Reference ID</span>
          <strong>{order.reference}</strong>
        </div>
        <span className={`status status--${order.status}`}>
          {active && <span className="pulse-dot" aria-hidden="true" />}
          {active ? 'Ready to show' : 'Collected'}
        </span>
      </div>

      <div className="ticket__meta">
        <span><Icon name="clock" size={16} /> <time dateTime={order.created}>{formatWhen(new Date(order.created))}</time></span>
        <span><Icon name="user" size={16} /> {order.customer}</span>
      </div>

      <ul className="ticket__lines" role="list" aria-label="Dishes">
        {order.lines.map(line => (
          <li key={line.id}><span className="ticket__qty">{line.quantity}×</span> {line.name}</li>
        ))}
      </ul>

      <div className="ticket__perf" aria-hidden="true" />

      <div className="ticket__foot">
        <div className="ticket__total">
          <span>{formatCount(order.count)}</span>
          <strong>{order.total === null ? 'Ask at counter' : formatPrice(order.total)}</strong>
        </div>
        <div className="ticket__actions">
          {active ? (
            <>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => onShowCard(order.reference)}><Icon name="ticket" size={16} /> Show card</button>
              <button type="button" className="btn btn--soft btn--sm" onClick={() => onCollected(order.reference)}><Icon name="check" size={16} /> Collected</button>
            </>
          ) : (
            <>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => onReorder(order)}><Icon name="repeat" size={16} /> Order again</button>
              <button type="button" className="btn btn--soft btn--sm" onClick={() => onShowCard(order.reference)}>View card</button>
            </>
          )}
          <button type="button" className="icon-btn" aria-label={`Remove order ${order.reference}`} onClick={() => onRemove(order.reference)}><Icon name="trash" size={18} /></button>
        </div>
      </div>
    </li>
  );
}

export default function OrdersScreen({ orders, onShowCard, onCollected, onRemove, onReorder, onNavigate }) {
  const active = orders.filter(order => order.status === 'active');
  const past = orders.filter(order => order.status !== 'active');
  const [view, setView] = useState(active.length || !past.length ? 'active' : 'past');
  const headingRef = useRef(null);
  // The ticket leaves the list, so move focus to the heading before it goes.
  const leave = action => reference => { headingRef.current?.focus({ preventScroll: true }); action(reference); };
  const shown = view === 'active' ? active : past;
  const views = [
    { id: 'active', label: 'Active', count: active.length },
    { id: 'past', label: 'History', count: past.length },
  ];

  return (
    <>
      <header className="screen-head">
        <p className="eyebrow eyebrow--dark"><Icon name="receipt" size={16} /> Saved on this device</p>
        <h1 tabIndex={-1} ref={headingRef}>My orders</h1>
        <p className="screen-head__lead">Show an active card at the counter, then mark it collected. Orders stay in this browser only.</p>
      </header>

      {orders.length === 0 ? (
        <div className="empty">
          <span className="empty__art" aria-hidden="true"><Icon name="receipt" size={40} /></span>
          <strong>No orders yet</strong>
          <p>Your order cards will appear here after you create them.</p>
          <button type="button" className="btn btn--primary" onClick={() => onNavigate('menu')}>Start an order <Icon name="arrow" size={18} /></button>
        </div>
      ) : (
        <>
          <div className="segmented segmented--narrow" role="group" aria-label="Show orders" style={{ '--index': view === 'active' ? 0 : 1, '--count': 2 }}>
            <span className="segmented__indicator" aria-hidden="true" />
            {views.map(option => (
              <button key={option.id} type="button" className="segmented__option" aria-pressed={view === option.id} onClick={() => setView(option.id)}>
                {option.label} <span className="segmented__count">{option.count}</span>
              </button>
            ))}
          </div>

          {shown.length === 0 ? (
            <div className="empty empty--small" key={view}>
              <span className="empty__art" aria-hidden="true"><Icon name={view === 'active' ? 'check' : 'clock'} size={34} /></span>
              <strong>{view === 'active' ? 'All caught up' : 'No past orders yet'}</strong>
              <p>{view === 'active' ? 'You have no orders waiting at the counter.' : 'Orders you mark as collected show up here.'}</p>
              {view === 'active' && <button type="button" className="btn btn--soft" onClick={() => onNavigate('menu')}>Order something</button>}
            </div>
          ) : (
            <ul className="tickets" role="list" key={view}>
              {shown.map((order, index) => (
                <SavedOrder key={order.reference} order={order} index={index} onShowCard={onShowCard} onCollected={leave(onCollected)} onRemove={leave(onRemove)} onReorder={onReorder} />
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}
