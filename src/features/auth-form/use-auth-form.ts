import { useCheckbox } from '@ui/checkbox/use-checkbox';
import { useInput } from '@ui/Input/use-input';
import { useForm } from './use-form';
import { useCallback } from 'react';
import { TOKEN } from '../../constants/local-storage-keys';
import { useLogin } from './api/login/use-login';
import type { LoginReturn } from './api/login/types';

export const useAuthForm = ({ onSuccess }: { onSuccess: () => void; }) => {
  const loginInput = useInput({
    label: "Логин",
    placeholder: "Логин",
  });

  const passwordInput = useInput({
    label: "Пароль",
    type: 'password',
    placeholder: "Пароль",
  });

  const saveCheckbox = useCheckbox({ label: "Запомнить данные" });

  const handleOnSuccess = useCallback(({ accessToken }: LoginReturn) => {
    const storage = saveCheckbox.checked ? localStorage : sessionStorage;

    storage.setItem(TOKEN, accessToken);

    onSuccess();
  }, [saveCheckbox.checked, onSuccess]);

  const { fetch: fetchLogin, loading, resetError, error } = useLogin({ onSuccess: handleOnSuccess });

  const { handleOnSubmit } = useForm({
    onSubmit: () => fetchLogin({ username: loginInput.value, password: passwordInput.value }),
    fields: [loginInput, passwordInput, saveCheckbox],
  });

  return {
    resetError,
    handleOnSubmit,
    error,
    loading,
    loginInput,
    passwordInput,
    saveCheckbox
  };
};