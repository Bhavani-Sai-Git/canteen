import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from './components/Icon.jsx';
import Nav from './components/Nav.jsx';
import OrderCard from './components/OrderCard.jsx';
import Toast from './components/Toast.jsx';
import CartScreen from './screens/CartScreen.jsx';
import HomeScreen from './screens/HomeScreen.jsx';
import MenuScreen from './screens/MenuScreen.jsx';
import OrdersScreen from './screens/OrdersScreen.jsx';
import { menu, storeName } from './config/menu.js';
import { formatCount, formatPrice, makeReference, maxQuantity, summarizeOrder } from './order.js';
import { loadName, loadOrders, saveName, saveOrders } from './storage.js';

const routes = { '': 'home', menu: 'menu', order: 'order', orders: 'orders' };
const titles = { home: 'Home', menu: 'Menu', order: 'Your order', orders: 'My orders' };
const menuItems = new Map(menu.flatMap(category => category.items.map(item => [item.id, item])));

function readRoute() {
  return routes[window.location.hash.replace(/^#\/?/, '')] ?? 'home';
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [quantities, setQuantities] = useState({});
  const [customer, setCustomer] = useState(loadName);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('');
  const [orders, setOrders] = useState(loadOrders);
  const [shownCard, setShownCard] = useState(null);
  const [toast, setToast] = useState(null);
  const [category, setCategory] = useState('all');
  const mainRef = useRef(null);
  const firstRender = useRef(true);
  const order = summarizeOrder(menu, quantities);
  const activeOrders = orders.filter(saved => saved.status === 'active').length;

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useLayoutEffect(() => {
    document.title = `${titles[route]} | ${storeName}`;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    mainRef.current?.querySelector('h1')?.focus({ preventScroll: true });
  }, [route]);

  useEffect(() => saveOrders(orders), [orders]);

  const navigate = useCallback(to => {
    const hash = to === 'home' ? '#/' : `#/${to}`;
    if (window.location.hash === hash || (to === 'home' && !window.location.hash)) setRoute(to);
    else window.location.hash = hash;
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);
  const showToast = useCallback((message, action) => setToast({ id: Date.now(), message, action }), []);

  function changeQuantity(item, change) {
    const quantity = (quantities[item.id] || 0) + change;
    if (quantity < 0 || quantity > maxQuantity) return;

    setQuantities(previous => {
      const next = { ...previous, [item.id]: quantity };
      if (quantity === 0) delete next[item.id];
      return next;
    });
    if (error?.field === 'items') setError(null);
    setStatus(`${item.name}, quantity ${quantity}.`);
  }

  function changeName(value) {
    setCustomer(value);
    if (error?.field === 'name' && value.trim()) setError(null);
  }

  function createOrder() {
    const name = customer.trim();
    if (!order.count) {
      setError({ field: 'items', message: 'Add at least one dish to create an order card.' });
      return false;
    }
    if (!name) {
      setError({ field: 'name', message: 'Enter your name to create an order card.' });
      return false;
    }

    let reference;
    try {
      reference = makeReference();
    } catch {
      setError({ field: 'reference', message: 'Could not create a reference ID. Try opening the menu in a modern browser.' });
      return false;
    }

    const saved = {
      reference,
      customer: name,
      created: new Date().toISOString(),
      lines: order.lines.map(({ id, name: dish, price, quantity, category: categoryId }) => ({ id, name: dish, price, quantity, category: categoryId })),
      count: order.count,
      total: order.total,
      status: 'active',
    };

    setOrders(previous => [saved, ...previous]);
    setQuantities({});
    setError(null);
    saveName(name);
    setShownCard({ reference, celebrate: true });
    return true;
  }

  function closeCard() {
    const celebrated = shownCard?.celebrate;
    setShownCard(null);
    if (celebrated) navigate('orders');
  }

  function markCollected(reference) {
    setOrders(previous => previous.map(saved => saved.reference === reference ? { ...saved, status: 'collected' } : saved));
    showToast('Marked as collected. Enjoy your meal!');
  }

  function removeOrder(reference) {
    const index = orders.findIndex(saved => saved.reference === reference);
    if (index < 0) return;
    const removed = orders[index];
    setOrders(previous => previous.filter(saved => saved.reference !== reference));
    showToast('Order removed.', {
      label: 'Undo',
      run: () => setOrders(previous => {
        if (previous.some(saved => saved.reference === reference)) return previous;
        const next = [...previous];
        next.splice(Math.min(index, next.length), 0, removed);
        return next;
      }),
    });
  }

  function reorder(saved) {
    const next = {};
    let missing = 0;
    for (const line of saved.lines) {
      if (menuItems.has(line.id)) next[line.id] = Math.min(maxQuantity, line.quantity);
      else missing += 1;
    }
    if (!Object.keys(next).length) {
      showToast('Those dishes are no longer on the menu.');
      return;
    }
    setQuantities(next);
    setError(null);
    navigate('order');
    showToast(missing ? 'Added what is still on the menu. Some dishes are no longer available.' : 'Your previous order is ready to review.');
  }

  function openCategory(id) {
    setCategory(id);
    navigate('menu');
  }

  const cardOrder = shownCard && orders.find(saved => saved.reference === shownCard.reference);
  const showCartBar = order.count > 0 && (route === 'home' || route === 'menu');

  return (
    <>
      <button className="skip-link" type="button" onClick={() => mainRef.current?.querySelector('h1')?.focus()}>Skip to content</button>
      <Nav route={route} cartCount={order.count} activeOrders={activeOrders} storeName={storeName} onNavigate={navigate} />

      <main ref={mainRef} key={route} className={`screen screen--${route}${showCartBar ? ' screen--with-bar' : ''}`}>
        {route === 'home' && (
          <HomeScreen
            storeName={storeName}
            menu={menu}
            customer={customer}
            orders={orders}
            onNavigate={navigate}
            onOpenCategory={openCategory}
            onShowCard={reference => setShownCard({ reference })}
          />
        )}
        {route === 'menu' && (
          <MenuScreen menu={menu} category={category} onCategoryChange={setCategory} quantities={quantities} onChange={changeQuantity} />
        )}
        {route === 'order' && (
          <CartScreen
            order={order}
            customer={customer}
            error={error}
            onNameChange={changeName}
            onChange={changeQuantity}
            onClear={() => { setQuantities({}); showToast('Your order was cleared.'); }}
            onSubmit={createOrder}
            onNavigate={navigate}
          />
        )}
        {route === 'orders' && (
          <OrdersScreen
            orders={orders}
            onShowCard={reference => setShownCard({ reference })}
            onCollected={markCollected}
            onRemove={removeOrder}
            onReorder={reorder}
            onNavigate={navigate}
          />
        )}
      </main>

      {showCartBar && (
        <button type="button" className="cart-bar" onClick={() => navigate('order')}>
          <span className="cart-bar__icon"><Icon name="bag" /><span className="cart-bar__count" key={order.count}>{order.count}</span></span>
          <span className="cart-bar__text">
            <strong>{formatCount(order.count)}</strong>
            {order.total !== null && <span>{formatPrice(order.total)}</span>}
          </span>
          <span className="cart-bar__cta">View order <Icon name="arrow" size={18} /></span>
        </button>
      )}

      <p className="sr-only" role="status">{status}</p>
      <Toast toast={toast} onDismiss={dismissToast} />
      {cardOrder && <OrderCard storeName={storeName} order={cardOrder} celebrate={shownCard.celebrate} onClose={closeCard} />}
    </>
  );
}
