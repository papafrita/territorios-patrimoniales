import type { ImageMetadata } from 'astro';

import galpon from '@/assets/fotos/losrios-galpon.jpg';
import diaguitasCalle from '@/assets/fotos/diaguitas-calle.jpg';
import antofagasta from '@/assets/fotos/antofagasta-caserio.jpg';
import participacion from '@/assets/fotos/participacion-diaguitas.jpg';
import comunidad from '@/assets/fotos/comunidad-llamas.jpg';
import salinas from '@/assets/fotos/salinas-lo-valdivia.jpg';

export const vision =
  'Visualizamos el territorio rural como fuente de diversidad cultural, material e inmaterial, un modelo de convivencia entre humanidad y naturaleza.';

export const visionHighlight = 'fuente de diversidad';

export const mision =
  'Entendemos el territorio rural como un lugar donde la convivencia entre las personas y la naturaleza da origen a un patrimonio material e inmaterial diverso. Trabajamos por un desarrollo más justo y sostenible para sus habitantes. Por eso buscamos revitalizar las construcciones y los paisajes tradicionales que guardan la memoria y la identidad de cada comunidad.';

export type Valor = {
  title: string;
  text: string;
  image: ImageMetadata;
  alt: string;
};

export const valores: Valor[] = [
  {
    title: 'Aprendizaje',
    text: 'Ponemos nuestras herramientas profesionales y nuestra experiencia con instituciones al servicio del saber patrimonial de las comunidades.',
    image: galpon,
    alt: 'Galpón tradicional de madera en la Región de Los Ríos',
  },
  {
    title: 'Sustentabilidad',
    text: 'Para que cada proyecto perdure, las personas del territorio deben poder darle continuidad con sus propios conocimientos y herramientas.',
    image: diaguitasCalle,
    alt: 'Fachadas continuas de adobe en el Pueblo de Diaguitas',
  },
  {
    title: 'Impulso',
    text: 'Cada iniciativa puede abrir paso a otras que ayuden a reconocer y cuidar las distintas expresiones del patrimonio cultural.',
    image: antofagasta,
    alt: 'Caserío de piedra en una quebrada de la Región de Antofagasta',
  },
  {
    title: 'Vinculación',
    text: 'Facilitamos la cooperación entre organizaciones públicas y privadas que trabajan con el patrimonio.',
    image: participacion,
    alt: 'Jornada de participación ciudadana con vecinos de Diaguitas',
  },
  {
    title: 'Compromiso',
    text: 'Nos mueve el trabajo con cada comunidad. Buscamos que sus resultados tengan sentido para quienes viven allí y perduren en el tiempo.',
    image: comunidad,
    alt: 'Pastores junto a su rebaño de llamas en el altiplano',
  },
  {
    title: 'Transparencia',
    text: 'Abrimos nuestros procesos de trabajo y revisamos las implicancias éticas de cada intervención.',
    image: salinas,
    alt: 'Registro audiovisual en las salinas de Lo Valdivia',
  },
];

export type Objetivo = { title: string; text: string };

export const objetivos: Objetivo[] = [
  {
    title: 'Registrar',
    text: 'Identificar y documentar edificios y paisajes de valor local.',
  },
  {
    title: 'Transmitir',
    text: 'Dar a conocer los oficios y saberes de cada territorio.',
  },
  {
    title: 'Conservar',
    text: 'Orientar el cuidado de construcciones y conjuntos patrimoniales.',
  },
  {
    title: 'Vincular',
    text: 'Reunir a comunidades e instituciones en proyectos compartidos.',
  },
];

export type Cifra = { value: string; text: string; source?: string };

export const cifras: Cifra[] = [
  { value: '83%', text: 'del territorio nacional es considerado rural' },
  {
    value: '263',
    text: 'de las 346 comunas de Chile son rurales',
    source: 'INE',
  },
  {
    value: '37,4%',
    text: 'de la población rural vive en condiciones de pobreza multidimensional, el doble que en las áreas urbanas',
  },
  {
    value: '27%',
    text: 'de los inmuebles protegidos por la Ley 17.288 de Monumentos Nacionales están en territorio rural',
  },
];
