function ThemeToggle({ isDarkMode, setIsDarkMode }) {
  return (
    <button
      type="button"
      className={`theme-toggle ${isDarkMode ? 'is-dark' : 'is-light'}`}
      onClick={() => setIsDarkMode((dark) => !dark)}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb">
          {isDarkMode ? (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          )}
        </span>
      </span>
      <span className="theme-toggle__label">{isDarkMode ? 'Dark' : 'Light'}</span>
    </button>
  );
}

export default ThemeToggle;
