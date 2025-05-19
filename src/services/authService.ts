// src/services/authService.ts


export const getAuthCredentials = (): { email: string; password: string } => {
  return {
    email: localStorage.getItem('email') || '',
    password: localStorage.getItem('password') || '',
  };
};

export const setAuthCredentials = (email: string, password: string): void => {
  localStorage.setItem('email', email);
  localStorage.setItem('password', password);
};

export const clearAuthCredentials = (): void => {
  localStorage.removeItem('email');
  localStorage.removeItem('password');
};
