import { useRef, useState } from 'react';

export function useDialog() {
  const [state, setState] = useState({ isOpen: false, key: 0 });
  const afterExit = useRef<(() => void) | null>(null);

  function open() {
    setState((current) => ({ isOpen: true, key: current.key + 1 }));
  }

  function close() {
    setState((current) => ({ ...current, isOpen: false }));
  }

  function closeThen(action: () => void) {
    afterExit.current = action;
    close();
  }

  function handleExited() {
    afterExit.current?.();
    afterExit.current = null;
  }

  return {
    isOpen: state.isOpen,
    key: state.key,
    hasOpened: state.key > 0,
    open,
    close,
    closeThen,
    handleExited,
  };
}
