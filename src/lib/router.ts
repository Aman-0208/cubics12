import { useEffect, useState } from 'react';

function getHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  return raw.split('/')[0] || 'home';
}

export function useHashRoute() {
  const [route, setRoute] = useState(getHash);

  useEffect(() => {
    const onChange = () => {
      setRoute(getHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export function navigate(to: string) {
  window.location.hash = `/${to}`;
}
