import { useEffect } from 'react';

// Đóng cửa sổ phóng to khi bấm phím Esc
export const useEscapeKey = (active: boolean, onClose: () => void) => {
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, onClose]);
};
