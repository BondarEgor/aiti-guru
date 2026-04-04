import { useCallback, useState } from 'react';
import type { InputProps } from './types';

type UseInputProps = Omit<InputProps, 'onInput'> & {
  initValue?: string;
};

export const useInput = ({ initValue = '', required = true, ...rest }: UseInputProps = {}) => {
  const [value, setValue] = useState(initValue);

  const onInput = useCallback((value: string) => {
    setValue(value);
  }, []);

  const validate = useCallback(() => {
    return true;
  }, []);

  const clear = useCallback(() => setValue(''), []);

  return {
    ...rest,
    clear,
    required,
    value,
    validate,
    onInput
  };
};