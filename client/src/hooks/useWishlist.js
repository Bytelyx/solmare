import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "solmare_wishlist";
const EVENT_NAME = "solmare-wishlist-updated";

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorage(slugs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // ignore storage quota errors
  }
}

export function useWishlist() {
  const [slugs, setSlugs] = useState(readStorage);

  useEffect(() => {
    const sync = () => setSlugs(readStorage());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isWishlisted = useCallback(
    (slug) => slugs.includes(slug),
    [slugs]
  );

  const toggle = useCallback((slug) => {
    const current = readStorage();
    const exists = current.includes(slug);
    const next = exists
      ? current.filter((item) => item !== slug)
      : [...current, slug];
    writeStorage(next);
    setSlugs(next);
    return !exists;
  }, []);

  const remove = useCallback((slug) => {
    const next = readStorage().filter((item) => item !== slug);
    writeStorage(next);
    setSlugs(next);
  }, []);

  const clear = useCallback(() => {
    writeStorage([]);
    setSlugs([]);
  }, []);

  return {
    slugs,
    count: slugs.length,
    isWishlisted,
    toggle,
    remove,
    clear,
  };
}
