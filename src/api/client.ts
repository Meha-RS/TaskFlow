const BASE_URL = 'http://localhost:3000';

export async function httpGet(path: string): Promise<unknown> {
  const response = await fetch(`${BASE_URL}${path}`);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
}