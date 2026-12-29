import { useLayoutEffect, useRef } from 'react';
import { maxQuantity } from '../order.js';
import Icon from './Icon.jsx';

// Shows a single Add button until the dish is in the order, then a − / + stepper.
// Focus follows the control that replaces the one the person pressed.
export default function Stepper({ item, quantity, onChange, compact = false }) {
  const addRef = useRef(null);
  const plusRef = useRef(null);
  const pendingFocus = useRef(null);

  useLayoutEffect(() => {
    if (pendingFocus.current === 'plus' && quantity > 0) plusRef.current?.focus();
    if (pendingFocus.current === 'add' && quantity === 0) addRef.current?.focus();
    pendingFocus.current = null;
  }, [quantity]);

  if (!quantity && !compact) {
    return (
      <button
        ref={addRef}
        type="button"
        className="add-button"
        aria-label={`Add ${item.name}`}
        onClick={() => { pendingFocus.current = 'plus'; onChange(item, 1); }}
      >
        Add <Icon name="plus" size={16} />
      </button>
    );
  }

  return (
    <div className={`stepper${compact ? ' stepper--compact' : ''}`} role="group" aria-label={`Quantity for ${item.name}`}>
      <button
        type="button"
        aria-label={`Remove one ${item.name}`}
        aria-disabled={quantity === 0}
        onClick={() => { if (quantity === 1) pendingFocus.current = 'add'; onChange(item, -1); }}
      >
        <Icon name={quantity === 1 ? 'trash' : 'minus'} size={16} />
      </button>
      <span className="stepper__value" key={quantity}>{quantity}</span>
      <button
        ref={plusRef}
        type="button"
        aria-label={`Add one ${item.name}`}
        aria-disabled={quantity === maxQuantity}
        onClick={() => onChange(item, 1)}
      >
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
