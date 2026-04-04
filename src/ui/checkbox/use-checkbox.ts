import { useCallback, useState } from 'react';
import type { CheckboxProps } from './types';

type UseCheckboxProps = Pick<CheckboxProps, 'required' | 'label'>;

export const useCheckbox = ({ required = false, ...rest }: UseCheckboxProps = {}) => {
  const [checked, setChecked] = useState(false);

  const onChange = useCallback(() => {
    setChecked(prev => !prev);
  }, []);

  const validate = useCallback(() => checked, [checked]);
  const clear = useCallback(() => setChecked(false), []);

  return {
    ...rest,
    clear,
    validate,
    required,
    checked,
    onChange
  };
};