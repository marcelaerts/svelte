export const formatDate = (date: string | null): string | null => {
  if (date === null) return null;
  return new Date(date).toLocaleDateString('nl-NL', { dateStyle: 'long' });
};
