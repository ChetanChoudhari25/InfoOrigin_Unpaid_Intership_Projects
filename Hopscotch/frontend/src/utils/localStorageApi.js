// src/utils/localStorageApi.js

export const getHistory = () => {
  try {
    const history = localStorage.getItem('history');
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error("Failed to retrieve history from local storage:", error);
    return [];
  }
};

export const addHistory = (item) => {
  const history = getHistory();
  const newItem = {
    id: Date.now(), // Unique ID for local storage
    request: item.method,
    api_link: item.apiUrl,
    timestamp: new Date().toISOString(),
  };
  // Add the new item to the beginning of the array
  const updatedHistory = [newItem, ...history];
  localStorage.setItem('history', JSON.stringify(updatedHistory));
  return newItem;
};

export const deleteHistory = (id) => {
  const history = getHistory();
  const updatedHistory = history.filter(item => item.id !== id);
  localStorage.setItem('history', JSON.stringify(updatedHistory));
};