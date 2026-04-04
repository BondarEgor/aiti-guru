import type { SVG } from '@model/svg';
import type { InputHTMLAttributes } from 'react';

export type InputProps = Pick<
  InputHTMLAttributes<HTMLInputElement>,
  "placeholder" | 'required' | 'type'
> & {
  value?: string;
  maxWidth?: number;
  onInput: (v: string) => void;
  label?: string;
  iconLeft?: SVG;
  iconRight?: {
    svg: SVG;
    onClick: () => void;
  };
};
