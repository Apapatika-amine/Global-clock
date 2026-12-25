import { useEffect, useRef, useState } from 'react';
import { formatOffset } from '../utils/timeUtils';

const LOCAL_OFFSET = -new Date().getTimezoneOffset() / 60;

export const TIME_ZONES = [
  { label: 'LOCAL', offset: LOCAL_OFFSET, city: 'My Device' },
  { label: 'UTC', offset: 0, city: 'London / Global' },
  { label: 'EST', offset: -5, city: 'New York' },
  { label: 'AST', offset: -4, city: 'Miami' },
  { label: 'BRT', offset: -3, city: 'São Paulo' },
  { label: 'BST', offset: 1, city: 'London (Summer)' },
  { label: 'CET', offset: 1, city: 'Paris / Berlin' },
  { label: 'EET', offset: 2, city: 'Athens / Helsinki' },
  { label: 'GST', offset: 4, city: 'Dubai' },
  { label: 'IST', offset: 5.5, city: 'Mumbai / Delhi' },
  { label: 'NPT', offset: 5.75, city: 'Kathmandu' },
  { label: 'CST', offset: 8, city: 'Beijing / Shanghai' },
  { label: 'JST', offset: 9, city: 'Tokyo' },
  { label: 'AEST', offset: 10, city: 'Sydney / Melbourne' },
  { label: 'NZST', offset: 12, city: 'Auckland' },
];

function TimeZoneSelector({ selectedTimeZone, onSelectTimeZone }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const selected = TIME_ZONES.find((zone) => zone.label === selectedTimeZone) || TIME_ZONES[0];

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setIsOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="tz-select" ref={rootRef}>
      <button
        type="button"
        className={`tz-select__trigger ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <svg className="tz-select__globe" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>

        <span className="tz-select__value">
          <strong>{selected.city}</strong>
          <small>{formatOffset(selected.offset)}</small>
        </span>

        <svg className={`tz-select__chevron ${isOpen ? 'is-open' : ''}`} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div className="tz-select__menu" role="listbox" aria-label="Choose a time zone">
          {TIME_ZONES.map((zone) => (
            <button
              key={zone.label}
              type="button"
              role="option"
              aria-selected={selectedTimeZone === zone.label}
              className={`tz-option ${selectedTimeZone === zone.label ? 'is-selected' : ''}`}
              onClick={() => {
                onSelectTimeZone(zone.label);
                setIsOpen(false);
              }}
            >
              <span className="tz-option__city">{zone.city}</span>
              <span className="tz-option__offset">{formatOffset(zone.offset)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default TimeZoneSelector;
