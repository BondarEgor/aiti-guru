import { useEffect } from "react";
import s from "./styles.module.css";

type Props = {
  text: string;
  open: boolean;
  onClose: () => void;
};

export const Toast = ({ text, open, onClose }: Props) => {
  useEffect(() => {
    if (!open) return;

    const id = setTimeout(() => {
      onClose();
    }, 2000);

    return () => clearTimeout(id);
  }, [open, onClose]);

  if (!open) return null;

  return <div className={s.toast}>{text}</div>;
};
