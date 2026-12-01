import { useEffect, useState } from 'react';

import { errorMessage } from '@/lib/errors';

type LoadState<Data> = { data: Data | null; error: string | null };

export function useApiData<Data>(loadFromModuleScope: () => Promise<Data>) {
  const [requestId, setRequestId] = useState(0);
  const [state, setState] = useState<LoadState<Data>>({ data: null, error: null });

  useEffect(() => {
    let isCurrentRequest = true;
    loadFromModuleScope().then(
      (data) => {
        if (isCurrentRequest) setState({ data, error: null });
      },
      (error: unknown) => {
        if (isCurrentRequest) {
          setState((current) => ({ data: current.data, error: errorMessage(error) }));
        }
      },
    );
    return () => {
      isCurrentRequest = false;
    };
  }, [loadFromModuleScope, requestId]);

  function reload() {
    setState((current) => ({ ...current, error: null }));
    setRequestId((current) => current + 1);
  }

  return { data: state.data, error: state.error, reload };
}
