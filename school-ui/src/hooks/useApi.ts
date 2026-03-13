import { useState, useEffect, useCallback } from 'react';
const API_BASE = (process.env.REACT_APP_API_BASE ?? 'http://localhost:8000/api').replace(/\/+$/, '');

export const useApiCrud = <T>(endpoint: string) => {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const url = `${API_BASE}/${endpoint}/`;
      const res = await fetch(url);
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status} ${res.statusText}${text ? ` - ${text}` : ''}`);
      }
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error');
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  const create = async (item: T) => {
    try {
      const url = `${API_BASE}/${endpoint}/`;
      const res = await fetch(url, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(item),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status} ${res.statusText}${text ? ` - ${text}` : ''}`);
      }
      await fetchData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create error');
    }
  };

  const update = async (id: number, item: T) => {
    try {
      const url = `${API_BASE}/${endpoint}/${id}/`;
      const res = await fetch(url, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(item),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status} ${res.statusText}${text ? ` - ${text}` : ''}`);
      }
      await fetchData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update error');
    }
  };

  const remove = async (id: number) => {
    try {
      const url = `${API_BASE}/${endpoint}/${id}/`;
      const res = await fetch(url, { method: 'DELETE' });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status} ${res.statusText}${text ? ` - ${text}` : ''}`);
      }
      await fetchData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete error');
    }
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, create, update, remove, refetch: fetchData };
};
