import { getTimeOfDay, getZonedDate } from '../utils/timeUtils';

function DateDisplay({ time, timeZoneOffset }) {
  const zoned = getZonedDate(time, timeZoneOffset);

  const weekday = zoned.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
  const month = zoned.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' });
  const day = String(zoned.getUTCDate()).padStart(2, '0');
  const year = zoned.getUTCFullYear();
  const period = getTimeOfDay(zoned.getUTCHours());

  return (
    <div className="date-display">
      <div className="date-display__top">
        <span className="date-display__weekday">{weekday}</span>
        <span className="date-display__separator" />
        <span className="date-display__period">{period}</span>
      </div>

      <div className="date-display__main">
        <span className="date-display__day">{day}</span>
        <span className="date-display__month">{month}</span>
        <span className="date-display__year">{year}</span>
      </div>
    </div>
  );
}

export default DateDisplay;
