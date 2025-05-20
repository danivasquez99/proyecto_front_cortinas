// utils/lumina.ts

export const loadLuminaScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    const scriptId = 'lumina-alerts-script';
    if (document.getElementById(scriptId)) {
      resolve(); // Ya está cargado
      return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://cdn.jsdelivr.net/gh/Moisesdemolf/lumina-alerts/lumina-alerts.js';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('No se pudo cargar Lumina Alerts'));
    document.body.appendChild(script);
  });
};