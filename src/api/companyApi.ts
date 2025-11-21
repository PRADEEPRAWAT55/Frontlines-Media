import axios from 'axios';

export interface Company {
  id: number;
  name: string;
  location: string;
  industry: string;
  employees: number;
  founded: number;
  description: string;
}

const API_BASE_URL = 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const getAllCompanies = async (): Promise<Company[]> => {
  try {
    const response = await apiClient.get<Company[]>('/companies');
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};
