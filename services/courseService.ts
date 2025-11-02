import { API_BASE_URL } from '../constants';
import { Course, CourseProps } from '../types';

export const fetchCourses = async (): Promise<Course[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/courses`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new TypeError("A resposta do servidor não é um JSON. A API pode estar offline.");
    }

    try {
      const data = await response.json();
      return data as Course[];
    } catch (error) {
      console.error("Failed to parse JSON response:", error);
      throw new Error("Erro ao processar a resposta do servidor. A resposta não é um JSON válido.");
    }
  } catch (error) {
    console.error("Failed to fetch courses:", error);
    if (error instanceof Error) {
        throw new Error(error.message);
    }
    throw new Error("Não foi possível conectar à API para buscar os cursos. Verifique sua conexão ou tente novamente mais tarde.");
  }
};

export const createCourse = async (courseData: CourseProps, token: string): Promise<Course> => {
  const response = await fetch(`${API_BASE_URL}/courses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(courseData),
  });

  const contentType = response.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
      throw new TypeError("A resposta do servidor não é um JSON. Verifique se a API está funcionando corretamente.");
  }
  
  let data;
  try {
    data = await response.json();
  } catch (error) {
    console.error("Failed to parse JSON response:", error);
    throw new Error("Erro ao processar a resposta do servidor. A resposta não é um JSON válido.");
  }

  if (!response.ok) {
    throw new Error(data.message || 'Falha ao criar o curso.');
  }

  return data;
};