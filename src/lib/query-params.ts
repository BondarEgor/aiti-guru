export const setQueryParam = (key: string, value: string | null) => {
  const url = new URL(window.location.href);

  if (!value) {
    url.searchParams.delete(key);
  } else {
    url.searchParams.set(key, value);
  }

  window.history.replaceState({}, "", url);
};

export const getQueryParam = (key: string) => {
  return new URLSearchParams(window.location.search).get(key);
};