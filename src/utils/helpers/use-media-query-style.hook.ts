import { useEffect, useState } from "react";

export const useMediaQueryStyle = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const handleChange = () => setMatches(mediaQuery.matches);

    // Configurar el estado inicial
    setMatches(mediaQuery.matches);

    // Agregar listener
    mediaQuery.addEventListener("change", handleChange);

    // Limpiar listener al desmontar
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [query]);

  return matches;
};
