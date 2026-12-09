export function readStoredValue(key, fallback, isValid = () => true) {
  try {
    const stored = window.localStorage.getItem(key);
    if (stored === null) return fallback;

    const value = JSON.parse(stored);
    if (isValid(value)) return value;

    console.error(`Ignoring invalid localStorage data for "${key}".`);
  } catch (error) {
    console.error(`Unable to read localStorage key "${key}".`, error);
  }

  return fallback;
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Unable to save localStorage key "${key}".`, error);
    return false;
  }
}
