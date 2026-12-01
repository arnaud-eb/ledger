import { useState } from 'react';

export function useDialog() {
  const [state, setState] = useState({ isOpen: false, key: 0 });

  function open() {
    setState((current) => ({ isOpen: true, key: current.key + 1 }));
  }

  function close() {
    setState((current) => ({ ...current, isOpen: false }));
  }

  return { isOpen: state.isOpen, key: state.key, hasOpened: state.key > 0, open, close };
}
