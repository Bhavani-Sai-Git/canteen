const labels = { veg: 'Veg', egg: 'Egg', 'non-veg': 'Non-veg' };

export default function DietMark({ diet, showLabel = false }) {
  if (!labels[diet]) return null;
  return (
    <span className={`diet diet--${diet}`}>
      <span className="diet__mark" aria-hidden="true" />
      {showLabel ? labels[diet] : <span className="sr-only">{labels[diet]}</span>}
    </span>
  );
}
