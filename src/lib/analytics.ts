let loaded = false;

export function initializeAnalytics() {
  if (loaded || !import.meta.env.VITE_ANALYTICS_DOMAIN) return;
  const script = document.createElement('script');
  script.defer = true;
  script.dataset.domain = import.meta.env.VITE_ANALYTICS_DOMAIN;
  script.src = import.meta.env.VITE_ANALYTICS_SRC || 'https://plausible.io/js/script.js';
  document.head.appendChild(script);
  loaded = true;
}
