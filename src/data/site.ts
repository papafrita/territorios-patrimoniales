export const site = {
  name: 'Fundación Territorios Patrimoniales',
  shortName: 'Territorios Patrimoniales',
  tagline: 'El territorio rural es diversidad cultural',
  description:
    'Fundación dedicada a conservar la arquitectura, los paisajes y las memorias de los territorios rurales de Chile, junto a sus comunidades.',
  email: 'contacto@territoriospatrimoniales.cl',
  offices: [
    {
      city: 'La Serena',
      address: 'Av. Pacífico N° 4899, oficina 73',
      region: 'Región de Coquimbo',
    },
    {
      city: 'La Reina',
      address: 'Los Laureles N° 6915-A',
      region: 'Región Metropolitana',
    },
  ],
  social: [
    {
      name: 'Instagram',
      handle: '@fterritoriospatrimoniales',
      url: 'https://www.instagram.com/fterritoriospatrimoniales/',
    },
    {
      name: 'LinkedIn',
      handle: 'Fundación Territorios Patrimoniales',
      url: 'https://www.linkedin.com/company/fundaci%C3%B3n-territoriospatrimoniales/',
    },
  ],
  // Video destacado en la portada. Se muestra solo si tiene URL.
  featuredVideo: {
    title: 'Las salinas de Lo Valdivia',
    url: '',
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Qué hacemos', href: '/que-hacemos' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Actualidad', href: '/actualidad' },
  { label: 'Publicaciones', href: '/publicaciones' },
];

export const utilityNav: NavItem[] = [
  { label: 'Transparencia', href: '/transparencia' },
  { label: 'Contacto', href: '/contacto' },
];
