const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const TIMEOUT = 10000;

const request = async (url, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });

    if (!response.ok) {
      throw new Error(`Ошибка запроса: ${response.status} ${response.statusText}`);
    }

    return response;
  } finally {
    clearTimeout(timeoutId);
  }
};
export const getData = async () => {
  const response = await request(`${BASE_URL}/data`);
  return response.json();
};
export const sendData = async (formData) => {
  const response = await request(`${BASE_URL}`, {
    method: 'POST',
    body: formData,
  });
  return response.json();
};
