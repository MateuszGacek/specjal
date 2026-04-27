export class FetchError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'FetchError';
  }
}

export const fetcher = async <TResponse>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<TResponse> => {
  const response = await fetch(input, {
    headers: {
      Accept: 'application/json',
      ...init?.headers,
    },
    ...init,
  });

  if (!response.ok) {
    throw new FetchError(`Request failed with status ${response.status}`, response.status);
  }

  return (await response.json()) as TResponse;
};
