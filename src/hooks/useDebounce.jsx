import { useEffect, useState } from "react";

export function useDebounce(inititalValue = "", delay = 1000) {
  const [debounce, setDebounce] = useState(inititalValue);
  const [isDebouncing, setIsDebouncing] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounce(inititalValue);
      setIsDebouncing(true);
    }, delay);
    return () => {
      clearTimeout(timer);
    };
  }, [inititalValue, delay]);
  return { debounce, isDebouncing };
}
