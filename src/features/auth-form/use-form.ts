import { useCallback, type SubmitEventHandler } from 'react';

type Field = {
  required: boolean;
  clear: () => void;
  validate: () => boolean;
};

interface UseFormProps {
  onSubmit: () => Promise<void> | void;
  onError?: () => void;
  fields: Field[];
}

export const useForm = ({ fields, onSubmit, onError }: UseFormProps) => {

  const handleOnSubmit: SubmitEventHandler<HTMLFormElement> = useCallback((e) => {
    e.preventDefault();

    let isAllValid = true;

    fields.forEach(f => {
      if (f.required) {
        const isFieldValid = f.validate();
        if (!isFieldValid) {
          isAllValid = false;
        }
      }
    });

    if (!isAllValid) {
      onError?.();
      return;
    }

    onSubmit();
  }, [fields, onError, onSubmit]);

  const handleReset = useCallback(() => {
    fields.forEach(f => f.clear());
  }, [fields]);


  return { handleReset, handleOnSubmit };
};