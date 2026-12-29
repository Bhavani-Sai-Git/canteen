import Icon from './Icon.jsx';

const tabs = [
  { id: 'home', label: 'Home', icon: 'home', href: '#/' },
  { id: 'menu', label: 'Menu', icon: 'menu', href: '#/menu' },
  { id: 'order', label: 'Your order', short: 'Order', icon: 'bag', href: '#/order' },
  { id: 'orders', label: 'My orders', short: 'Orders', icon: 'receipt', href: '#/orders' },
];

function Badge({ value, label }) {
  if (!value) return null;
  return <span className="badge" key={value} aria-label={label}>{value}</span>;
}

export default function Nav({ route, cartCount, activeOrders, storeName }) {
  const index = Math.max(0, tabs.findIndex(tab => tab.id === route));
  const badges = {
    order: <Badge value={cartCount} label={`${cartCount} in your order`} />,
    orders: <Badge value={activeOrders} label={`${activeOrders} active`} />,
  };

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar__inner">
          <a href="#/" className="brand">
            <span className="brand__mark"><Icon name="bowl" size={22} /></span>
            <span className="brand__name">{storeName}</span>
          </a>
          <nav className="tabs" aria-label="Main" style={{ '--index': index }}>
            <span className="tabs__indicator" aria-hidden="true" />
            {tabs.map(tab => (
              <a key={tab.id} href={tab.href} className="tabs__link" aria-current={route === tab.id ? 'page' : undefined}>
                <Icon name={tab.icon} size={18} />
                {tab.label}
                {badges[tab.id]}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <nav className="dock" aria-label="Main" style={{ '--index': index }}>
        <span className="dock__indicator" aria-hidden="true" />
        {tabs.map(tab => (
          <a key={tab.id} href={tab.href} className="dock__link" aria-current={route === tab.id ? 'page' : undefined}>
            <span className="dock__icon"><Icon name={tab.icon} size={22} />{badges[tab.id]}</span>
            <span className="dock__label">{tab.short ?? tab.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
