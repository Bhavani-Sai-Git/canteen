import { useState } from 'react';
import DietMark from '../components/DietMark.jsx';
import Icon from '../components/Icon.jsx';
import { categoryPhotos } from '../components/photos.js';
import Stepper from '../components/Stepper.jsx';
import { formatPrice, hasPrice } from '../order.js';

const diets = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'egg', label: 'Egg' },
  { id: 'non-veg', label: 'Non-veg' },
];

function DishCard({ item, photo, quantity, index, onChange }) {
  return (
    <li className={`dish${quantity ? ' dish--selected' : ''}`} style={{ '--i': index }}>
      <div className="dish__photo">
        {photo && <img src={photo} alt="" width="128" height="128" loading="lazy" />}
        {quantity > 0 && <span className="dish__qty" key={quantity} aria-hidden="true">{quantity}</span>}
      </div>
      <div className="dish__body">
        <div className="dish__title">
          <DietMark diet={item.diet} />
          <h3>{item.name}</h3>
        </div>
        {item.description && <p className="dish__desc">{item.description}</p>}
        <div className="dish__foot">
          <span className="dish__price">{hasPrice(item.price) ? formatPrice(item.price) : 'Price on request'}</span>
          <Stepper item={item} quantity={quantity} onChange={onChange} />
        </div>
      </div>
    </li>
  );
}

export default function MenuScreen({ menu, category, onCategoryChange, quantities, onChange }) {
  const [diet, setDiet] = useState('all');
  const [query, setQuery] = useState('');
  const tabs = [{ id: 'all', name: 'All dishes' }, ...menu];
  const tabIndex = Math.max(0, tabs.findIndex(tab => tab.id === category));
  const search = query.trim().toLowerCase();

  const sections = menu
    .filter(section => category === 'all' || section.id === category)
    .map(section => ({
      ...section,
      items: section.items.filter(item => (diet === 'all' || item.diet === diet) && (!search || item.name.toLowerCase().includes(search))),
    }))
    .filter(section => section.items.length);

  let index = 0;

  return (
    <>
      <header className="screen-head">
        <p className="eyebrow eyebrow--dark"><Icon name="menu" size={16} /> Today&rsquo;s menu</p>
        <h1 tabIndex={-1}>The menu</h1>
        <p className="screen-head__lead">Everything is tossed fresh in the wok. Tap <strong>Add</strong> to build your order.</p>
      </header>

      <div className="menu-tools">
        <div className="segmented" role="group" aria-label="Menu categories" style={{ '--index': tabIndex, '--count': tabs.length }}>
          <span className="segmented__indicator" aria-hidden="true" />
          {tabs.map(tab => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={category === tab.id}
              className="segmented__option"
              onClick={() => onCategoryChange(tab.id)}
            >
              {tab.name}
            </button>
          ))}
        </div>

        <div className="menu-tools__row">
          <label className="search">
            <Icon name="search" size={18} />
            <span className="sr-only">Search dishes</span>
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search dishes" autoComplete="off" />
          </label>
          <div className="chips" role="group" aria-label="Filter by diet">
            {diets.map(option => (
              <button key={option.id} type="button" className="chip" aria-pressed={diet === option.id} onClick={() => setDiet(option.id)}>
                {option.id !== 'all' && <span className={`diet diet--${option.id}`}><span className="diet__mark" aria-hidden="true" /></span>}
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="menu-sections" key={`${category}-${diet}`}>
        {sections.length === 0 && (
          <div className="empty empty--small">
            <span className="empty__art" aria-hidden="true"><Icon name="search" size={34} /></span>
            <strong>No dishes match</strong>
            <p>Try a different search or filter.</p>
            <button type="button" className="btn btn--soft" onClick={() => { setQuery(''); setDiet('all'); }}>Clear filters</button>
          </div>
        )}
        {sections.map(section => (
          <section key={section.id} className="menu-section" aria-labelledby={`section-${section.id}`}>
            <div className="menu-section__head">
              <img src={categoryPhotos[section.id]} alt="" width="48" height="48" />
              <div>
                <h2 id={`section-${section.id}`}>{section.name}</h2>
                <p>{section.tagline}</p>
              </div>
            </div>
            <ul className="dish-grid" role="list">
              {section.items.map(item => (
                <DishCard key={item.id} item={item} photo={categoryPhotos[section.id]} quantity={quantities[item.id] || 0} index={index++} onChange={onChange} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
