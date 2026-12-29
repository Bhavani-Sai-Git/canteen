import heroPhoto from '../assets/wok-noodles.jpg';
import Icon from '../components/Icon.jsx';
import { formatCount, formatPrice, formatWhen } from '../order.js';

function greeting(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const steps = [
  { icon: 'menu', title: 'Pick your dishes', text: 'Browse the menu and add what you fancy.' },
  { icon: 'ticket', title: 'Create an order card', text: 'Enter your name to get a card with a reference ID.' },
  { icon: 'bowl', title: 'Show it at the counter', text: 'The store manager prepares it and takes payment.' },
];

export default function HomeScreen({ storeName, menu, customer, orders, onNavigate, onOpenCategory, onShowCard }) {
  const firstName = customer.trim().split(/\s+/)[0];
  const active = orders.filter(order => order.status === 'active').slice(0, 2);
  const lowest = Math.min(...menu.flatMap(category => category.items.map(item => item.price)).filter(Number.isFinite));

  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__copy">
          <p className="eyebrow"><Icon name="flame" size={16} /> {greeting(new Date().getHours())}{firstName ? `, ${firstName}` : ''}</p>
          <h1 id="home-title" tabIndex={-1}>Hot from<br /><span className="hero__accent">the wok.</span></h1>
          <p className="hero__lead">Fried rice and noodles, tossed fresh at {storeName}. Pick your dishes, grab an order card and skip the guesswork at the counter.</p>
          <div className="hero__actions">
            <button type="button" className="btn btn--primary btn--lg" onClick={() => onNavigate('menu')}>
              Order now <Icon name="arrow" size={18} />
            </button>
            {orders.length > 0 && (
              <button type="button" className="btn btn--glass btn--lg" onClick={() => onNavigate('orders')}>
                <Icon name="receipt" size={18} /> My orders
              </button>
            )}
          </div>
          {Number.isFinite(lowest) && (
            <dl className="hero__stats">
              <div><dt>Dishes</dt><dd>{menu.reduce((count, category) => count + category.items.length, 0)}</dd></div>
              <div><dt>Starting at</dt><dd>{formatPrice(lowest)}</dd></div>
            </dl>
          )}
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__ring" />
          <div className="hero__plate"><img src={heroPhoto} alt="" width="1104" height="736" fetchPriority="high" /></div>
          <span className="steam steam--1" /><span className="steam steam--2" /><span className="steam steam--3" />
          <span className="float-chip float-chip--a"><Icon name="flame" size={16} /> Wok-tossed</span>
          <span className="float-chip float-chip--b"><Icon name="clock" size={16} /> Made to order</span>
        </div>
      </section>

      {active.length > 0 && (
        <section className="section" aria-labelledby="active-title">
          <div className="section__head">
            <h2 id="active-title">Ready to show</h2>
            <a href="#/orders" className="link-arrow">All orders <Icon name="arrow" size={16} /></a>
          </div>
          <div className="active-strip">
            {active.map(order => (
              <button key={order.reference} type="button" className="active-pill" onClick={() => onShowCard(order.reference)}>
                <span className="pulse-dot" aria-hidden="true" />
                <span className="active-pill__text">
                  <strong>{order.reference}</strong>
                  <span>{formatWhen(new Date(order.created))} · {formatCount(order.count)}</span>
                </span>
                <span className="active-pill__cta">Show card <Icon name="ticket" size={16} /></span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="crave-title">
        <div className="section__head">
          <h2 id="crave-title">What are you craving?</h2>
          <a href="#/menu" className="link-arrow" onClick={() => onOpenCategory('all')}>Full menu <Icon name="arrow" size={16} /></a>
        </div>
        <div className="category-cards">
          {menu.map((category, index) => {
            const prices = category.items.map(item => item.price).filter(Number.isFinite);
            return (
              <button
                key={category.id}
                type="button"
                className={`category-card category-card--${category.id}`}
                style={{ '--i': index, '--photo': `url(${heroPhoto})` }}
                onClick={() => onOpenCategory(category.id)}
              >
                <span className="category-card__photo" aria-hidden="true" />
                <span className="category-card__shade" aria-hidden="true" />
                <span className="category-card__body">
                  <span className="category-card__count">{category.items.length} dishes</span>
                  <strong>{category.name}</strong>
                  <span>{category.tagline}</span>
                  <span className="category-card__cta">
                    {prices.length > 0 && <>From {formatPrice(Math.min(...prices))}</>}
                    <span className="category-card__arrow"><Icon name="arrow" size={18} /></span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="section__head"><h2 id="how-title">How it works</h2></div>
        <ol className="steps" role="list">
          {steps.map((step, index) => (
            <li key={step.title} className="step" style={{ '--i': index }}>
              <span className="step__num" aria-hidden="true">{index + 1}</span>
              <span className="step__icon"><Icon name={step.icon} size={24} /></span>
              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
