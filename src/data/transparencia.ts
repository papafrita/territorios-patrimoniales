export type DocumentoTransparencia = {
  title: string;
  year: number;
  entity: string;
  url?: string;
};

export const documentos: DocumentoTransparencia[] = [
  {
    title: 'Actualización del inventario del patrimonio cultural inmueble de la Región de Antofagasta',
    year: 2023,
    entity: 'Dirección de Arquitectura, Ministerio de Obras Públicas',
    url: 'https://heyzine.com/flip-book/23d7206a36.html',
  },
  {
    title: 'Fondo de Fortalecimiento de Organizaciones Patrimoniales 2025',
    year: 2025,
    entity: 'Servicio Nacional del Patrimonio Cultural (Serpat)',
    url: 'https://heyzine.com/flip-book/5541210288.html',
  },
  {
    title: 'Actualización del inventario del patrimonio cultural inmueble de la Región del Biobío',
    year: 2025,
    entity: 'Dirección de Arquitectura, Ministerio de Obras Públicas',
  },
];
