
const STORAGE_KEY_PREFIX = "procureflow_";

export const getData = (key, fallback = []) => {
  try {
    const savedData = localStorage.getItem(
      `${STORAGE_KEY_PREFIX}${key}`
    );

    return savedData ? JSON.parse(savedData) : fallback;
  } catch (error) {
    console.error("Error reading LocalStorage:", error);
    return fallback;
  }
};

export const saveData = (key, data) => {
  try {
    localStorage.setItem(
      `${STORAGE_KEY_PREFIX}${key}`,
      JSON.stringify(data)
    );

    // Notify other components in this application
    window.dispatchEvent(new Event("procureflow-storage"));
  } catch (error) {
    console.error("Error saving to LocalStorage:", error);
  }
};
