const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

type RequestOptions = RequestInit & {
  authToken?: string;
};

export async function apiFetch<T>(
  path: string,
  { authToken, headers, ...options }: RequestOptions = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Erro na requisicao: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
