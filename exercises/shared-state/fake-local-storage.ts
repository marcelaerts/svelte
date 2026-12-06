// Geen oefening: een nep-localStorage voor de tests. Hij bewaart alles in een Map in het geheugen.
// In de tests zet `vi.stubGlobal('localStorage', createFakeLocalStorage())` hem op de plek van de echte.

export const createFakeLocalStorage = (): Storage => {
  const data = new Map<string, string>();

  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => {
      data.delete(key);
    },
    setItem: (key, value) => {
      data.set(key, String(value));
    }
  };
};
