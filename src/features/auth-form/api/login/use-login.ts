import { useQuery } from '../../../../hooks/use-query';
import { login } from './api';
import type { LoginReturn } from './types';

export const useLogin = ({ onSuccess }: { onSuccess: (data: LoginReturn) => void; }) => {
  const props = useQuery({ onSuccess, fetchFn: login });

  return props;
};