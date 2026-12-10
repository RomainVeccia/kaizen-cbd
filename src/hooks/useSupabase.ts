"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

// ============================================================
// Generic hook for CRUD operations on a Supabase table
// ============================================================

interface UseTableOptions {
  orderBy?: string;
  orderAsc?: boolean;
  filter?: Record<string, unknown>;
}

interface UseTableResult<T> {
  data: T[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  create: (item: Partial<T>) => Promise<{ data: T | null; error: string | null }>;
  update: (id: string, updates: Partial<T>) => Promise<{ data: T | null; error: string | null }>;
  remove: (id: string) => Promise<boolean>;
}

export function useTable<T extends { id: string }>(
  tableName: string,
  demoData: T[] = [],
  options: UseTableOptions = {}
): UseTableResult<T> {
  const [data, setData] = useState<T[]>(demoData);
  const [loading, setLoading] = useState(!DEMO_MODE);
  const [error, setError] = useState<string | null>(null);

  const { orderBy = "created_at", orderAsc = false, filter } = options;

  const fetchData = useCallback(async () => {
    if (DEMO_MODE) {
      setData(demoData);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let query = supabase.from(tableName).select("*");

      if (filter) {
        for (const [key, value] of Object.entries(filter)) {
          query = query.eq(key, value);
        }
      }

      query = query.order(orderBy, { ascending: orderAsc });

      const { data: rows, error: fetchError } = await query;

      if (fetchError) {
        setError(fetchError.message);
        setData(demoData); // Fallback to demo data
      } else {
        setData((rows as T[]) || []);
      }
    } catch (err) {
      setError("Erreur de connexion à la base de données");
      setData(demoData);
    } finally {
      setLoading(false);
    }
  }, [tableName, orderBy, orderAsc, DEMO_MODE]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const create = useCallback(
    async (item: Partial<T>): Promise<{ data: T | null; error: string | null }> => {
      if (DEMO_MODE) {
        const newItem = { ...item, id: Date.now().toString() } as T;
        setData((prev) => [newItem, ...prev]);
        return { data: newItem, error: null };
      }

      // Strip empty id to let Supabase generate a UUID
      const { id: _id, ...itemWithoutId } = item as Partial<T> & { id?: string };
      const payload = _id ? item : itemWithoutId;

      const { data: row, error: insertError } = await supabase
        .from(tableName)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .insert(payload as any)
        .select()
        .single();

      if (insertError) {
        setError(insertError.message);
        return { data: null, error: insertError.message };
      }

      setData((prev) => [row as T, ...prev]);
      return { data: row as T, error: null };
    },
    [tableName]
  );

  const update = useCallback(
    async (id: string, updates: Partial<T>): Promise<{ data: T | null; error: string | null }> => {
      if (DEMO_MODE) {
        setData((prev) =>
          prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
        );
        return { data: { ...updates, id } as T, error: null };
      }

      const { data: row, error: updateError } = await supabase
        .from(tableName)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .update(updates as any)
        .eq("id", id)
        .select()
        .single();

      if (updateError) {
        setError(updateError.message);
        return { data: null, error: updateError.message };
      }

      setData((prev) =>
        prev.map((item) => (item.id === id ? (row as T) : item))
      );
      return { data: row as T, error: null };
    },
    [tableName]
  );

  const remove = useCallback(
    async (id: string): Promise<boolean> => {
      if (DEMO_MODE) {
        setData((prev) => prev.filter((item) => item.id !== id));
        return true;
      }

      const { error: deleteError } = await supabase
        .from(tableName)
        .delete()
        .eq("id", id);

      if (deleteError) {
        setError(deleteError.message);
        return false;
      }

      setData((prev) => prev.filter((item) => item.id !== id));
      return true;
    },
    [tableName]
  );

  return { data, loading, error, refresh: fetchData, create, update, remove };
}

// ============================================================
// Hook for a single row (settings, etc.)
// ============================================================

interface UseSingleRowResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  update: (updates: Partial<T>) => Promise<T | null>;
}

export function useSingleRow<T extends { id: string }>(
  tableName: string,
  demoData: T | null = null
): UseSingleRowResult<T> {
  const [data, setData] = useState<T | null>(demoData);
  const [loading, setLoading] = useState(!DEMO_MODE);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (DEMO_MODE) {
      setData(demoData);
      setLoading(false);
      return;
    }

    async function fetch() {
      setLoading(true);
      const { data: row, error: fetchError } = await supabase
        .from(tableName)
        .select("*")
        .limit(1)
        .single();

      if (fetchError) {
        setError(fetchError.message);
        setData(demoData);
      } else {
        setData(row as T);
      }
      setLoading(false);
    }

    fetch();
  }, [tableName]);

  const update = useCallback(
    async (updates: Partial<T>): Promise<T | null> => {
      if (!data) return null;

      if (DEMO_MODE) {
        const updated = { ...data, ...updates };
        setData(updated);
        return updated;
      }

      const { data: row, error: updateError } = await supabase
        .from(tableName)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .update(updates as any)
        .eq("id", data.id)
        .select()
        .single();

      if (updateError) {
        setError(updateError.message);
        return null;
      }

      setData(row as T);
      return row as T;
    },
    [tableName, data]
  );

  return { data, loading, error, update };
}

// ============================================================
// Public read hook (for the public site — no auth needed)
// ============================================================

export function usePublicTable<T>(
  tableName: string,
  fallback: T[] = [],
  options: UseTableOptions = {}
): { data: T[]; loading: boolean } {
  const [data, setData] = useState<T[]>(fallback);
  const [loading, setLoading] = useState(true);

  const { orderBy = "sort_order", orderAsc = true, filter } = options;

  useEffect(() => {
    if (DEMO_MODE) {
      setData(fallback);
      setLoading(false);
      return;
    }

    async function fetch() {
      let query = supabase.from(tableName).select("*");

      if (filter) {
        for (const [key, value] of Object.entries(filter)) {
          query = query.eq(key, value);
        }
      }

      query = query.order(orderBy, { ascending: orderAsc });

      const { data: rows } = await query;
      setData((rows as T[]) || fallback);
      setLoading(false);
    }

    fetch();
  }, [tableName]);

  return { data, loading };
}
