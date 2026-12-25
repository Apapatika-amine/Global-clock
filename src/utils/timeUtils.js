// Shared time helpers. All zoned calculations shift the timestamp by the
// chosen UTC offset and then read UTC fields, which keeps behaviour identical
// regardless of the browser's own local timezone.

export function pad2(value) {
  return String(value).padStart(2, '0');
}

export function getZonedDate(date, offsetHours = 0) {
  return new Date(date.getTime() + offsetHours * 60 * 60 * 1000);
}

export function formatOffset(offsetHours = 0) {
  if (offsetHours === 0) return 'UTC';

  const sign = offsetHours > 0 ? '+' : '-';
  const absolute = Math.abs(offsetHours);
  const hours = Math.floor(absolute);
  const minutes = Math.round((absolute - hours) * 60);

  return `UTC${sign}${pad2(hours)}:${pad2(minutes)}`;
}

export function getTimeOfDay(hour) {
  if (hour < 5) return 'Late Night';
  if (hour < 12) return 'Morning';
  if (hour < 17) return 'Afternoon';
  if (hour < 21) return 'Evening';
  return 'Night';
}
