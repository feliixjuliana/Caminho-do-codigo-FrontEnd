import { API_BASE_URL } from '../constants';

export const loginAdmin = async (username: string, passwordText: string) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, passwordText }),
  });

  const contentType = response.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
      throw new TypeError("A resposta do servidor não é um JSON. A API pode estar offline ou com problemas.");
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    console.error("Failed to parse JSON response:", error);
    throw new Error("Erro ao processar a resposta do servidor. A resposta não é um JSON válido.");
  }

  if (!response.ok) {
    throw new Error(data.message || 'Falha no login. Verifique suas credenciais.');
  }

  return data;
};