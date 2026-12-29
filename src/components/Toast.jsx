import { useEffect } from 'react';
import Icon from './Icon.jsx';

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onDismiss, toast.action ? 6000 : 3500);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.id}>
          <Icon name="sparkle" size={18} className="toast__icon" />
          <span>{toast.message}</span>
          {toast.action && (
            <button type="button" className="toast__action" onClick={() => { toast.action.run(); onDismiss(); }}>{toast.action.label}</button>
          )}
          <button type="button" className="toast__close" aria-label="Dismiss" onClick={onDismiss}><Icon name="close" size={16} /></button>
        </div>
      )}
    </div>
  );
}
