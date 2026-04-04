interface Login {
  username: string;
  password: string;
}

interface LoginReturn {
  id: number,
  username: string,
  email: string,
  firstName: string,
  lastName: string,
  gender: string,
  image: string,
  accessToken: string;
  refreshToken: string;
}

export const login = async ({ username, password }: Login): Promise<LoginReturn> => {
  const response = await fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username,
      password,
      expiresInMins: 30,
    }),
  });

  if (!response.ok) {
    let message = 'Unknown error';

    const data = await response.json();

    if (data.message) {
      message = data.message;
    }

    throw new Error(message);
  }

  const data = await response.json();

  return data;
};