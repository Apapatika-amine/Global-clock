import { useEffect, useRef } from 'react';
import { getZonedDate } from '../utils/timeUtils';

const TICKS = Array.from({ length: 60 }, (_, index) => index);
const NUMERALS = Array.from({ length: 12 }, (_, index) => {
  const angle = (index * 30 - 90) * (Math.PI / 180);
  return {
    value: index === 0 ? 12 : index,
    x: 50 + 33 * Math.cos(angle),
    y: 50 + 33 * Math.sin(angle),
  };
});

function AnalogClock({ time, timeZoneOffset }) {
  const hourRef = useRef(null);
  const minuteRef = useRef(null);
  const secondRef = useRef(null);
  const liveRef = useRef({ time, timeZoneOffset });
  liveRef.current = { time, timeZoneOffset };

  // Drive the hands from requestAnimationFrame so the second hand glides
  // smoothly instead of jumping once per second.
  useEffect(() => {
    let frame;

    const tick = () => {
      const { time: now, timeZoneOffset: offset } = liveRef.current;
      const zoned = getZonedDate(now, offset);

      const seconds = zoned.getUTCSeconds() + zoned.getUTCMilliseconds() / 1000;
      const minutes = zoned.getUTCMinutes() + seconds / 60;
      const hours = (zoned.getUTCHours() % 12) + minutes / 60;

      if (hourRef.current) hourRef.current.style.transform = `rotate(${hours * 30}deg)`;
      if (minuteRef.current) minuteRef.current.style.transform = `rotate(${minutes * 6}deg)`;
      if (secondRef.current) secondRef.current.style.transform = `rotate(${seconds * 6}deg)`;

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="analog-clock">
      <div className="analog-clock__halo" aria-hidden="true" />
      <svg className="analog-clock__face" viewBox="0 0 100 100" role="img" aria-label="Analog clock">
        <defs>
          <radialGradient id="clock-face-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" className="face-gradient__inner" />
            <stop offset="100%" className="face-gradient__outer" />
          </radialGradient>
        </defs>

        <circle className="clock-bezel" cx="50" cy="50" r="49" />
        <circle className="clock-face-disc" cx="50" cy="50" r="46.5" fill="url(#clock-face-gradient)" />
        <circle className="clock-inner-ring" cx="50" cy="50" r="43" />

        {TICKS.map((index) => (
          <line
            key={index}
            className={index % 5 === 0 ? 'clock-tick clock-tick--hour' : 'clock-tick'}
            x1="50"
            y1={index % 5 === 0 ? '6' : '7.5'}
            x2="50"
            y2={index % 5 === 0 ? '11.5' : '10'}
            transform={`rotate(${index * 6} 50 50)`}
          />
        ))}

        {NUMERALS.map((numeral) => (
          <text key={numeral.value} className="clock-numeral" x={numeral.x} y={numeral.y}>
            {numeral.value}
          </text>
        ))}

        <g ref={hourRef} className="clock-hand clock-hand--hour">
          <line x1="50" y1="52" x2="50" y2="26" />
        </g>
        <g ref={minuteRef} className="clock-hand clock-hand--minute">
          <line x1="50" y1="53" x2="50" y2="17" />
        </g>
        <g ref={secondRef} className="clock-hand clock-hand--second">
          <line x1="50" y1="56" x2="50" y2="13" />
        </g>

        <circle className="clock-center" cx="50" cy="50" r="2.6" />
      </svg>
    </div>
  );
}

export default AnalogClock;
