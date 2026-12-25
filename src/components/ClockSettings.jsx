import TimeZoneSelector from './TimeZoneSelector';
import { formatOffset, getZonedDate, pad2 } from '../utils/timeUtils';

function ClockSettings({
  is24Hour,
  setIs24Hour,
  isDarkMode,
  setIsDarkMode,
  currentTime,
  timeZoneOffset,
  selectedTimeZone,
  onSelectTimeZone,
}) {
  const zoned = getZonedDate(currentTime, timeZoneOffset);
  const shortDate = zoned.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const shortTime = zoned.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: !is24Hour,
    timeZone: 'UTC',
  });

  return (
    <div className="settings">
      <div className="settings__header">
        <div>
          <p className="settings__eyebrow">Control center</p>
          <h2>Preferences</h2>
        </div>
        <span className="settings__live"><i /> Live</span>
      </div>

      <section className="settings__section">
        <h3>Time format</h3>
        <div className="segmented" role="group" aria-label="Time format">
          <button
            type="button"
            className={`segmented__btn ${!is24Hour ? 'is-active' : ''}`}
            onClick={() => setIs24Hour(false)}
          >
            12 hour
          </button>
          <button
            type="button"
            className={`segmented__btn ${is24Hour ? 'is-active' : ''}`}
            onClick={() => setIs24Hour(true)}
          >
            24 hour
          </button>
        </div>
      </section>

      <section className="settings__section">
        <h3>Appearance</h3>
        <div className="segmented" role="group" aria-label="Theme">
          <button
            type="button"
            className={`segmented__btn ${isDarkMode ? 'is-active' : ''}`}
            onClick={() => setIsDarkMode(true)}
          >
            Dark
          </button>
          <button
            type="button"
            className={`segmented__btn ${!isDarkMode ? 'is-active' : ''}`}
            onClick={() => setIsDarkMode(false)}
          >
            Light
          </button>
        </div>
      </section>

      <section className="settings__section">
        <h3>Time zone</h3>
        <TimeZoneSelector
          selectedTimeZone={selectedTimeZone}
          onSelectTimeZone={onSelectTimeZone}
        />
      </section>

      <section className="settings__section">
        <h3>Selected zone</h3>
        <div className="zone-card">
          <div className="zone-card__row">
            <span>Date</span>
            <strong>{shortDate}</strong>
          </div>
          <div className="zone-card__row">
            <span>Time</span>
            <strong>{shortTime}</strong>
          </div>
          <div className="zone-card__row">
            <span>Offset</span>
            <strong>{formatOffset(timeZoneOffset)}</strong>
          </div>
          <div className="zone-card__row">
            <span>Seconds</span>
            <strong>{pad2(zoned.getUTCSeconds())}</strong>
          </div>
        </div>
      </section>

      <p className="settings__note">Times are calculated from your device clock. No network connection required.</p>
    </div>
  );
}

export default ClockSettings;
