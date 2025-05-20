export const userName = 'TonyAdmin';

export const menuSections = [
  {
    title: 'Panel de control',
    items: [
      { label: 'Administrador de productos', to: '/products/list', external: false },
      { label: 'Administrador de pedidos', to: '/pedidos', external: false }
    ]
  },
  {
    title: 'Navegación',
    items: [
      { label: 'Home', to: '/semanau/home', external: false },
      { label: 'Calendario', to: '/semanau/calendario', external: false },
      { label: 'Nosotros', to: '/semanau/nosotros', external: false },
      { label: 'Usuarios', to: '/users/', external: false },
      { label: 'Google', to: 'https://www.google.com', external: true }
    ]
  }
];