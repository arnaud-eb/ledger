import { useRef, useState } from 'react';

export function useDialog() {
  const [state, setState] = useState({ isOpen: false, key: 0 });
  const afterExit = useRef<(() => void) | null>(null);

  function runPendingAfterExit() {
    const pendingAction = afterExit.current;
    afterExit.current = null;
    pendingAction?.();
  }

  function open() {
    runPendingAfterExit();
    setState((current) => ({ isOpen: true, key: current.key + 1 }));
  }

  function close() {
    setState((current) => ({ ...current, isOpen: false }));
  }

  function closeThen(action: () => void) {
    runPendingAfterExit();
    afterExit.current = action;
    close();
  }

  return {
    isOpen: state.isOpen,
    key: state.key,
    hasOpened: state.key > 0,
    open,
    close,
    closeThen,
    handleExited: runPendingAfterExit,
  };
}
