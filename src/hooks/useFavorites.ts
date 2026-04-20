import { useState, useEffect } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('favorite_tools');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }

    const handleStorage = () => {
      const updated = localStorage.getItem('favorite_tools');
      if (updated) {
        setFavorites(JSON.parse(updated));
      }
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('favorites-updated', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('favorites-updated', handleStorage);
    };
  }, []);

  const toggleFavorite = (toolId: string) => {
    const saved = localStorage.getItem('favorite_tools');
    let currentFavorites: string[] = [];
    if (saved) {
      currentFavorites = JSON.parse(saved);
    }
    const idx = currentFavorites.indexOf(toolId);
    if (idx > -1) {
      currentFavorites.splice(idx, 1);
    } else {
      currentFavorites.push(toolId);
    }
    localStorage.setItem('favorite_tools', JSON.stringify(currentFavorites));
    setFavorites(currentFavorites);
    window.dispatchEvent(new Event('favorites-updated'));
  };

  return { favorites, toggleFavorite };
};
