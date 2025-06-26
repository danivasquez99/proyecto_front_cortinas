import React, { createContext, useContext, useState, useRef } from 'react';
import './NotificationDefinitive.css';

const NotificationContext = createContext();
export const useNotification = () => useContext(NotificationContext);

export default function NotificationDefinitive({ children }) {
  const [toasts, setToasts] = useState([]);
  const idCounter = useRef(0); // ID incremental

  const showNotification = (message, type = 'success', duration = 3000) => {
    const id = idCounter.current++;
    setToasts((prev) => [...prev, { id, message, type, visible: true }]);

    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, visible: false } : t))
      );
    }, duration);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration + 400);
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              backgroundColor:
                toast.type === 'success'
                  ? '#8b0000'
                  : toast.type === 'error'
                  ? '#b91c1c'
                  : '#1f2937',
            }}
            className={`${
              toast.visible ? 'toast-slide-in' : 'toast-slide-out'
            } rounded shadow px-4 py-3 text-white font-serif transition-all duration-300 w-72`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}
