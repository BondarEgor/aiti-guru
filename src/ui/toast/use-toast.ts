import { useState } from 'react';

export const useToast = () => {
  const [open, setOpen] = useState(false);

  return {
    open,
    onOpen: () => setOpen(true),
    onClose: () => setOpen(false),
  };
};