// utils/dateUtils.ts
export const fixToISODate = (rawDate: string): string => {
  if (!rawDate) return "";

  // Si ya está en formato ISO válido
  if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) return rawDate;

  const parts = rawDate.split(/[-,]/);
  if (parts.length === 3) {
    const [dd, mm, yyyy] = parts;
    return `${yyyy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
  }

  return rawDate; // fallback
};
