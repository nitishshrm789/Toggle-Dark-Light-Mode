// ============================
// Dark Light Mode Toggle
// ============================

// DOM Elements
const themeToggleBtn = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Theme Constants
const THEME_KEY = 'theme-preference';
const LIGHT_THEME = 'light';
const DARK_THEME = 'dark';

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initializeTheme);

// Event listener for toggle button
themeToggleBtn.addEventListener('click', toggleTheme);

// ============================
// Functions
// ============================

/**
 * Initialize theme on page load
 * Checks localStorage, system preference, or defaults to light mode
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);

    if (savedTheme) {
        // Use saved theme preference
        setTheme(savedTheme);
    } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = prefersDark ? DARK_THEME : LIGHT_THEME;
        setTheme(initialTheme);
    }

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem(THEME_KEY)) {
            const newTheme = e.matches ? DARK_THEME : LIGHT_THEME;
            setTheme(newTheme);
        }
    });
}

/**
 * Toggle between light and dark theme
 */
function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme') || LIGHT_THEME;
    const newTheme = currentTheme === LIGHT_THEME ? DARK_THEME : LIGHT_THEME;
    setTheme(newTheme);
}

/**
 * Set the theme and update DOM
 * @param {string} theme - The theme to set ('light' or 'dark')
 */
function setTheme(theme) {
    // Update data-theme attribute on HTML element
    htmlElement.setAttribute('data-theme', theme);

    // Save preference to localStorage
    localStorage.setItem(THEME_KEY, theme);

    // Update button icon
    updateToggleIcon(theme);

    // Update document meta theme-color for mobile browsers
    updateMetaThemeColor(theme);

    // Dispatch custom event for other scripts to listen to
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
}

/**
 * Update the toggle button icon based on current theme
 * @param {string} theme - The current theme
 */
function updateToggleIcon(theme) {
    const icon = themeToggleBtn.querySelector('.toggle-icon');
    icon.textContent = theme === DARK_THEME ? '☀️' : '🌙';

    // Optional: Add animation class
    icon.style.animation = 'none';
    setTimeout(() => {
        icon.style.animation = '';
    }, 10);
}

/**
 * Update meta theme-color for mobile browsers
 * @param {string} theme - The current theme
 */
function updateMetaThemeColor(theme) {
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');

    if (!metaThemeColor) {
        metaThemeColor = document.createElement('meta');
        metaThemeColor.name = 'theme-color';
        document.head.appendChild(metaThemeColor);
    }

    // Set the appropriate color for mobile browser UI
    metaThemeColor.content = theme === DARK_THEME ? '#1a1a1a' : '#ffffff';
}

/**
 * Example: Listen for theme changes in other parts of your application
 * Uncomment to use
 */
// window.addEventListener('themechange', (e) => {
//     console.log('Theme changed to:', e.detail.theme);
//     // Update any external resources, APIs, etc.
// });

// ============================
// Optional: Keyboard Shortcut Support
// ============================

/**
 * Keyboard shortcut: Press Ctrl+Shift+T (or Cmd+Shift+T on Mac) to toggle theme
 * Uncomment to enable
 */
// document.addEventListener('keydown', (e) => {
//     if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
//         e.preventDefault();
//         toggleTheme();
//     }
// });
