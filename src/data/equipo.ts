import type { ImageMetadata } from 'astro';

import mireya from '@/assets/equipo/mireya-danilo.jpg';
import jocelyn from '@/assets/equipo/jocelyn-tilleria.jpg';
import javiera from '@/assets/equipo/javiera-bustamante.jpg';
import felipe from '@/assets/equipo/felipe-cordova.jpg';

export type Persona = {
  name: string;
  role?: string;
  bio: string;
  photo?: ImageMetadata;
};

export const equipoFundador: Persona[] = [
  {
    name: 'Mireya Danilo Brzovic',
    role: 'Directora',
    bio: 'Arquitecta de la Facultad de Arquitectura y Urbanismo de la Universidad de Chile. Especialista en patrimonio arquitectónico y urbano, ejerce de forma independiente, enseña y dirige la Fundación.',
    photo: mireya,
  },
  {
    name: 'Jocelyn Tillería González',
    role: 'Fundadora',
    bio: 'Arquitecta de la Universidad Austral de Chile. Máster en Restauración Arquitectónica y doctora en Patrimonio Arquitectónico por la Universidad Politécnica de Madrid. Arquitecta independiente y docente.',
    photo: jocelyn,
  },
  {
    name: 'Javiera Bustamante Danilo',
    role: 'Fundadora',
    bio: 'Antropóloga social de la Universidad de Chile. Máster en Gestión del Patrimonio Cultural y doctora en Gestión del Patrimonio y la Cultura por la Universidad de Barcelona. Académica del Departamento de Antropología de la Universidad Alberto Hurtado.',
    photo: javiera,
  },
  {
    name: 'Felipe Córdova Carrasco',
    role: 'Fundador',
    bio: 'Arquitecto de la Universidad Austral de Chile. Máster en Restauración Arquitectónica por la Universidad Politécnica de Madrid. Arquitecto independiente.',
    photo: felipe,
  },
];

export const equipoColaborador: Persona[] = [
  {
    name: 'Nicole Eujenio',
    bio: 'Integró el equipo del estudio sobre las normas de intervención para la Zona Típica Pueblo de Diaguitas, en la Región de Coquimbo.',
  },
  {
    name: 'Natalia Jorquera',
    bio: 'Integró el equipo que actualizó el Inventario de Patrimonio Cultural Inmueble de la Región de Antofagasta.',
  },
];
