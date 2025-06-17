// src/utils/sectionStorage.js
export const SECTION_KEY = "productSections";

export function loadSections() {
  const stored = localStorage.getItem(SECTION_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveSections(sections) {
  localStorage.setItem(SECTION_KEY, JSON.stringify(sections));
}
