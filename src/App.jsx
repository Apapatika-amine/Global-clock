import { useCallback, useEffect, useMemo, useState } from 'react';
import DigitalClock from './components/DigitalClock';
import AnalogClock from './components/AnalogClock';
import DateDisplay from './components/DateDisplay';
import ClockSettings from './components/ClockSettings';
import ThemeToggle from './components/ThemeToggle';
import { TIME_ZONES } from './components/TimeZoneSelector';
import { formatOffset, getZonedDate } from './utils/timeUtils';

function App() {
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [view, setView] = useState('digital');
  const [is24Hour, setIs24Hour] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedTimeZone, setSelectedTimeZone] = useState('LOCAL');
  const [showSettings, setShowSettings] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  const selectedZone = useMemo(
    () => TIME_ZONES.find((zone) => zone.label === selectedTimeZone) || TIME_ZONES[0],
    [selectedTimeZone],
  );
  const offset = selectedZone.offset;
  const zonedDate = getZonedDate(currentTime, offset);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }, []);

  return (
    <div className={`app ${isDarkMode ? 'app--dark' : 'app--light'}`}>
      <div className="app__background" aria-hidden="true">
        <span className="orb orb--one" />
        <span className="orb orb--two" />
        <span className="orb orb--three" />
        <span className="grid-overlay" />
        <span className="particle-field" />
      </div>

      <div className="app__shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand__mark" aria-hidden="true">◷</span>
            <span className="brand__text">
              <strong>GLOBAL CLOCK</strong>
              <small>Time without borders</small>
            </span>
          </div>

          <div className="topbar__actions">
            <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
            <button
              type="button"
              className={`icon-button ${showSettings ? 'is-active' : ''}`}
              onClick={() => setShowSettings((visible) => !visible)}
              aria-label="Toggle settings"
              title="Toggle settings"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.61.7 1.06 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </button>
          </div>
        </header>

        <main className="workspace">
          <section className="clock-stage">
            <div className="stage-header">
              <span className="live-badge"><i /> Live</span>
              <span className="stage-location">{selectedZone.city} · {formatOffset(offset)}</span>
            </div>

            <div className="clock-view">
              {view === 'digital' ? (
                <DigitalClock time={currentTime} is24Hour={is24Hour} timeZoneOffset={offset} />
              ) : (
                <AnalogClock time={currentTime} timeZoneOffset={offset} />
              )}
            </div>

            <DateDisplay time={currentTime} timeZoneOffset={offset} />

            <div className="view-switch" role="group" aria-label="Clock view">
              <button
                type="button"
                className={`view-switch__btn ${view === 'digital' ? 'is-active' : ''}`}
                onClick={() => setView('digital')}
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="4" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 18v3" />
                </svg>
                Digital
              </button>
              <button
                type="button"
                className={`view-switch__btn ${view === 'analog' ? 'is-active' : ''}`}
                onClick={() => setView('analog')}
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3.5 2" />
                </svg>
                Analog
              </button>
            </div>
          </section>

          {showSettings && (
            <aside className="settings-panel">
              <ClockSettings
                is24Hour={is24Hour}
                setIs24Hour={setIs24Hour}
                isDarkMode={isDarkMode}
                setIsDarkMode={setIsDarkMode}
                currentTime={currentTime}
                timeZoneOffset={offset}
                selectedTimeZone={selectedTimeZone}
                onSelectTimeZone={setSelectedTimeZone}
              />
            </aside>
          )}
        </main>

        <footer className="footer">
          <span className="footer__item">
            Local date
            <strong>{zonedDate.toLocaleDateString('en-CA', { timeZone: 'UTC' })}</strong>
          </span>

          <button type="button" className="footer__fullscreen" onClick={toggleFullscreen}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
            </svg>
            {isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          </button>

          <span className="footer__item footer__item--right">
            Powered by your system clock
          </span>
        </footer>
      </div>
    </div>
  );
}

export default App;
