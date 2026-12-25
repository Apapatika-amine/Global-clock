import { useEffect, useState } from 'react';
import { getZonedDate, pad2 } from '../utils/timeUtils';

function DigitalClock({ time, is24Hour, timeZoneOffset }) {
  const zoned = getZonedDate(time, timeZoneOffset);
  const hour24 = zoned.getUTCHours();
  const minute = zoned.getUTCMinutes();
  const second = zoned.getUTCSeconds();

  const hour = is24Hour ? hour24 : hour24 % 12 || 12;
  const period = hour24 < 12 ? 'AM' : 'PM';

  // A quick glow pulse on every new second gives the display a "live" feel.
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    setPulse(true);
    const timeout = window.setTimeout(() => setPulse(false), 220);
    return () => window.clearTimeout(timeout);
  }, [second]);

  return (
    <div className="digital-clock">
      <div className="digital-clock__glow" aria-hidden="true" />

      <div className="digital-time" role="timer" aria-label={`${pad2(hour)}:${pad2(minute)}:${pad2(second)} ${is24Hour ? '' : period}`}>
        <div className="time-block">
          <span className={`time-block__digits ${pulse ? 'is-pulsing' : ''}`}>
            {pad2(hour)}
          </span>
          {!is24Hour && <span className="time-block__period">{period}</span>}
        </div>

        <span className="time-colon" aria-hidden="true"><i /><i /></span>

        <div className="time-block">
          <span className="time-block__digits">{pad2(minute)}</span>
        </div>

        <span className="time-colon" aria-hidden="true"><i /><i /></span>

        <div className="time-block time-block--seconds">
          <span className={`time-block__digits ${pulse ? 'is-pulsing' : ''}`}>
            {pad2(second)}
          </span>
        </div>
      </div>

      <div className="digital-caption">
        <span className="digital-caption__dot" />
        {is24Hour ? '24-hour format' : '12-hour format'}
      </div>
    </div>
  );
}

export default DigitalClock;
