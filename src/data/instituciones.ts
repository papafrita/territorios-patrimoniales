import type { ImageMetadata } from 'astro';

import arquitika from '@/assets/instituciones/arquitika.png';
import pragmac from '@/assets/instituciones/pragmac.png';
import raices from '@/assets/instituciones/raices-del-mundo.png';
import naupa from '@/assets/instituciones/naupa.png';
import pulso from '@/assets/instituciones/pulso.jpg';

export type Institucion = { name: string; logo: ImageMetadata; url?: string };

export const instituciones: Institucion[] = [
  { name: 'Arquitika', logo: arquitika },
  { name: 'Pragmac Consulting', logo: pragmac },
  { name: 'Raíces del Mundo', logo: raices },
  { name: 'Ñaupa', logo: naupa },
  { name: 'Pulso Consultores', logo: pulso },
];
