import { useCallback, useState } from 'react';

type Callback = () => void;

interface Props<TData, TArgs extends unknown[]> {
  fetchFn: (...args: TArgs) => Promise<TData>;
  onError?: Callback;
  onSuccess?: (data: TData) => void;
  onFinally?: Callback;
}

export const useQuery = <TData, TArgs extends unknown[] = []>({ fetchFn, onError, onFinally, onSuccess }: Props<TData, TArgs>) => {
  const [data, setData] = useState<TData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async (...args: TArgs) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const data = await fetchFn(...args);
      setData(data);
      onSuccess?.(data);
    } catch (e) {
      setError((e as Error).message);
      onError?.();
    } finally {
      onFinally?.();
      setLoading(false);
    }
  }, [fetchFn, onError, onFinally, onSuccess]);

  return {
    error,
    loading,
    data,
    fetch,
    resetError: () => setError(null)
  };
};