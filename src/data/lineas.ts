import type { ImageMetadata } from 'astro';

import caspana from '@/assets/fotos/caspana.jpg';
import taller from '@/assets/fotos/taller-panoramica.jpg';
import participacion from '@/assets/fotos/participacion-diaguitas.jpg';

export type Linea = {
  id: string;
  title: string;
  text: string;
};

export type GrupoLineas = {
  id: string;
  title: string;
  image: ImageMetadata;
  alt: string;
  grayscale?: boolean;
  lineas: [Linea, Linea];
};

export const lineasDeTrabajo: GrupoLineas[] = [
  {
    id: 'proteccion-y-educacion',
    title: 'Protección y educación',
    image: caspana,
    alt: 'Vista aérea del valle de Caspana, en la Región de Antofagasta',
    lineas: [
      {
        id: 'proteccion',
        title: 'Protección y resguardo del patrimonio inmueble',
        text: 'Elaboramos expedientes para la protección de inmuebles y zonas patrimoniales, proyectos de restauración y rehabilitación, y planes de gestión para áreas de valor cultural que ayudan a activar la economía de los territorios rurales. Las prioridades se definen junto a quienes habitan cada lugar.',
      },
      {
        id: 'educacion',
        title: 'Educación patrimonial',
        text: 'Diseñamos acciones educativas y participativas, materiales didácticos y actividades que acercan el patrimonio a niñas, niños y adultos de cada comunidad.',
      },
    ],
  },
  {
    id: 'investigacion-e-intangible',
    title: 'Investigación y patrimonio intangible',
    image: taller,
    alt: 'Mesa de trabajo con planos durante un taller con la comunidad',
    grayscale: true,
    lineas: [
      {
        id: 'investigacion',
        title: 'Investigación y levantamiento de información patrimonial',
        text: 'Estudiamos el patrimonio cultural, elaboramos catálogos y reconstruimos la historia de las localidades. En Antofagasta, el trabajo de terreno permitió documentar los inmuebles y reunir sus antecedentes en un inventario.',
      },
      {
        id: 'patrimonio-intangible',
        title: 'Patrimonio intangible',
        text: 'Registramos los oficios, saberes y memorias que dan sentido a la arquitectura y al paisaje de cada territorio, para que sigan transmitiéndose entre generaciones.',
      },
    ],
  },
  {
    id: 'cooperacion-y-divulgacion',
    title: 'Cooperación y divulgación',
    image: participacion,
    alt: 'Presentación de resultados a vecinos y vecinas de Diaguitas',
    lineas: [
      {
        id: 'vinculacion',
        title: 'Vinculación y cooperación',
        text: 'Trabajamos con comunidades, instituciones públicas y organizaciones locales. En Los Ríos, un convenio con la Asociación Patrimonial Cultural apoya iniciativas conjuntas en la región.',
      },
      {
        id: 'difusion',
        title: 'Difusión y divulgación',
        text: 'Compartimos los resultados de los estudios mediante publicaciones, encuentros y recursos digitales. Las rutas patrimoniales acercan la arquitectura y los oficios locales a nuevos públicos.',
      },
    ],
  },
];
