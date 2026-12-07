import type { ImageMetadata } from 'astro';

import capsula from '@/assets/noticias/capsula-del-tiempo.jpg';
import encuentro from '@/assets/noticias/encuentro-madera-2025.jpg';
import cierreAntofagasta from '@/assets/noticias/cierre-inventario-antofagasta.jpg';
import participacionAntofagasta from '@/assets/noticias/participacion-antofagasta.jpg';
import premio from '@/assets/noticias/premio-ar-pa.jpg';
import espana from '@/assets/noticias/visita-espana.jpg';
import convenio from '@/assets/noticias/convenio-los-rios.jpg';
import diaguitas from '@/assets/noticias/participacion-diaguitas.jpg';
import magister from '@/assets/noticias/magister-fau.jpg';
import exposicionLosRios from '@/assets/noticias/exposicion-los-rios.jpg';

export type Noticia = {
  date: string;
  title: string;
  text: string;
  image: ImageMetadata;
  alt: string;
  tags?: string[];
};

export const noticias: Noticia[] = [
  {
    date: '2026-04-02',
    title: 'Charla en Cápsula del Tiempo: Providencia',
    text: 'La Fundación participó en el Día de los Patrimonios 2025 con la charla «Providencia como paisaje cultural», parte de la actividad Cápsula del Tiempo.',
    image: capsula,
    alt: 'Afiche de la actividad Cápsula del Tiempo en Providencia',
    tags: ['Difusión'],
  },
  {
    date: '2026-03-02',
    title: 'Encuentro Madera 2025: Arquitectura y Patrimonio en la Región de Los Ríos',
    text: 'La Asociación Patrimonial Cultural de la Región de Los Ríos, la Fundación y ChileHaus convocaron un encuentro para conversar sobre cómo la arquitectura en madera puede contribuir al desarrollo local.',
    image: encuentro,
    alt: 'Afiche del Encuentro Madera 2025',
    tags: ['Región de Los Ríos'],
  },
  {
    date: '2025-03-07',
    title:
      'Cierre del estudio «Actualización del Inventario de Patrimonio Cultural Inmueble de la Región de Antofagasta»',
    text: 'La Fundación dio por concluida la actualización del inventario de inmuebles patrimoniales de Antofagasta e invitó a consultar los resultados del trabajo regional.',
    image: cierreAntofagasta,
    alt: 'Portadas de los tomos del Inventario de Patrimonio Inmueble de Antofagasta',
    tags: ['Región de Antofagasta', 'Inventario'],
  },
  {
    date: '2024-12-05',
    title:
      'Última jornada de participación ciudadana del inventario de patrimonio inmueble de Antofagasta',
    text: 'Se presentaron los resultados del estudio y la estructura de la publicación impresa, compuesta por cuatro tomos.',
    image: participacionAntofagasta,
    alt: 'Invitación a la jornada de participación ciudadana en Antofagasta',
    tags: ['Participación ciudadana'],
  },
  {
    date: '2024-11-16',
    title: 'Primer Premio categoría Innovación en el Congreso Internacional AR&PA 2024',
    text: 'En Valladolid, España, recibimos este reconocimiento por el proyecto «Diseño de rutas patrimoniales para la difusión del patrimonio arquitectónico rural de la Región de Los Ríos».',
    image: premio,
    alt: 'Diapositiva del Primer Premio en la categoría Innovación de AR&PA 2024',
    tags: ['Reconocimiento'],
  },
  {
    date: '2024-09-26',
    title: 'Visita técnica en España',
    text: 'Nos reunimos con la Fundación San Millán de la Cogolla y la Fundación Santa María la Real para recopilar experiencias sobre gestión y puesta en valor del patrimonio.',
    image: espana,
    alt: 'Equipo de la Fundación durante la visita técnica en España',
    tags: ['Colaboración internacional'],
  },
  {
    date: '2024-08-06',
    title: 'Convenio de colaboración con la Asociación Patrimonial Cultural de la Región de Los Ríos',
    text: 'El acuerdo permitirá trabajar en conjunto en iniciativas que fomenten el desarrollo y el conocimiento del patrimonio cultural de la región.',
    image: convenio,
    alt: 'Firma del convenio con la Asociación Patrimonial Cultural de la Región de Los Ríos',
    tags: ['Convenio'],
  },
  {
    date: '2024-04-25',
    title: 'Reunión de participación ciudadana con la comunidad del Pueblo de Diaguitas',
    text: 'En el salón parroquial de Diaguitas, comuna de Vicuña, presentamos los resultados del estudio base para las normas de intervención de la Zona Típica.',
    image: diaguitas,
    alt: 'Vecinos y vecinas de Diaguitas durante la presentación de resultados',
    tags: ['Participación ciudadana'],
  },
  {
    date: '2024-04-24',
    title: 'Exposición en el Magíster en Intervención del Patrimonio Arquitectónico, FAU, Universidad de Chile',
    text: 'Compartimos los resultados del estudio «Siguiendo las huellas de los constructores tradicionales en madera» de la Región de Los Ríos.',
    image: magister,
    alt: 'Afiche de la exposición en el Magíster en Intervención del Patrimonio Arquitectónico',
    tags: ['Difusión'],
  },
  {
    date: '2024-04-16',
    title: 'Exposición en la Asociación Patrimonial Cultural de la Región de Los Ríos',
    text: 'Presentamos el diseño de rutas patrimoniales para la difusión del patrimonio arquitectónico rural de la Región de Los Ríos.',
    image: exposicionLosRios,
    alt: 'Presentación del proyecto de rutas patrimoniales en Los Ríos',
    tags: ['Región de Los Ríos'],
  },
];

export type Prensa = {
  medium: string;
  date: string;
  title: string;
  text: string;
  url?: string;
};

export const prensa: Prensa[] = [
  {
    medium: 'Diario de Valdivia',
    date: '2025-03-13',
    title: 'Los Ríos se reúne en torno a la arquitectura en madera',
    text: 'El medio presenta el encuentro organizado en Valdivia y Paillaco por la Asociación Patrimonial Cultural de la Región de Los Ríos, la Fundación y ChileHaus.',
  },
  {
    medium: 'Antofagasta TV',
    date: '2025-02-12',
    title: 'Un nuevo registro del patrimonio inmueble de Antofagasta',
    text: 'El reportaje da cuenta de la actualización del catastro regional y de la participación de las comunidades en el estudio de la Fundación y Arquitika.',
  },
];
