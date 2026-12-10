"use client";

import { useState, useRef, useCallback } from "react";
import { searchCity } from "@/lib/geo";
import type { CityResult } from "@/lib/types";

export function useCitySearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CityResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCity, setSelectedCity] = useState<CityResult | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleQueryChange = useCallback((value: string) => {
    setQuery(value);
    setSelectedCity(null);

    if (timerRef.current) clearTimeout(timerRef.current);

    if (value.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    timerRef.current = setTimeout(async () => {
      const cities = await searchCity(value);
      setResults(cities);
      setLoading(false);
    }, 300);
  }, []);

  const selectCity = useCallback((city: CityResult) => {
    setSelectedCity(city);
    setQuery(city.label);
    setResults([]);
  }, []);

  const clear = useCallback(() => {
    setQuery("");
    setResults([]);
    setSelectedCity(null);
  }, []);

  return {
    query,
    results,
    loading,
    selectedCity,
    handleQueryChange,
    selectCity,
    clear,
  };
}
