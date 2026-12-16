export interface Habitacion {
  id: string;
  nombre: string;
  precio: number;
  capacidad: string;
  descripcion: string;
  descripcion_larga: string;
  amenidades: string[];
  imagen: string;
  galeria: string[];
  orden?: number;
}

// Número de WhatsApp del Hotel Amanecer Veleño (sin + ni espacios)
export const WHATSAPP_NUMBER = '573115671610';

// Número de WhatsApp de DCR Studios (cámbialo por el tuyo si es diferente)
export const DCR_WHATSAPP_NUMBER = '573223210007';

// Datos iniciales de respaldo (se muestran mientras carga Supabase o si aún no lo configuras)
export const habitacionesDefault: Habitacion[] = [
  {
    id: 'estandar',
    nombre: 'Habitación Estándar',
    precio: 45000,
    capacidad: '1 - 2 Personas',
    descripcion: 'Cama doble, baño privado, Wi-Fi de alta velocidad, TV y ventilación natural.',
    descripcion_larga:
      'Pensada para viajeros de negocios o escapadas cortas en Vélez. Ofrece un ambiente tranquilo, ropa de cama de alta calidad, baño privado con agua caliente y todo lo necesario para un descanso reparador.',
    amenidades: [
      'Cama doble',
      'Baño privado con agua caliente',
      'Wi-Fi de alta velocidad',
      'Televisor Smart TV',
      'Ventilación natural',
      'Servicio de aseo diario',
    ],
    imagen: "/estandar.jpg",
     galeria: ["/estandar.jpg"],
    orden: 1,
  },
  {
    id: 'superior',
    nombre: 'Habitación Superior',
    precio: 100000,
    capacidad: '2 Personas',
    descripcion: 'Cama Queen, balcón con vista a Vélez, escritorio de trabajo y desayuno incluido.',
    descripcion_larga:
      'Ideal para parejas o estadías prolongadas. Cuenta con un espacio más amplio, balcón privado para disfrutar el clima de Vélez, zona de trabajo cómoda y desayuno incluido cada mañana.',
    amenidades: [
      'Cama Queen Size',
      'Balcón privado',
      'Desayuno incluido',
      'Escritorio de trabajo',
      'Baño privado con agua caliente',
      'Wi-Fi de alta velocidad y Smart TV',
    ],
    imagen: "/suite.jpg",
    galeria: ["/suite.jpg"],
    orden: 2,
  },
  {
    id: 'familiar',
    nombre: 'Suite Familiar Amanecer Veleño',
    precio: 45000,
    capacidad: 'Hasta 4 Personas',
    descripcion: 'Dos camas dobles, sala de estar privada, agua caliente y desayuno típico santandereano.',
    descripcion_larga:
      'Nuestra habitación más amplia, diseñada para familias o grupos pequeños. Incluye dos camas dobles, sala de estar independiente, baño amplio y desayuno típico santandereano para todos los huéspedes.',
    amenidades: [
      'Dos camas dobles',
      'Sala de estar privada',
      'Desayuno santandereano incluido',
      'Baño amplio con agua caliente',
      'Wi-Fi de alta velocidad y Smart TV',
      'Espacio para equipaje familiar',
    ],
    imagen: "/familiar.jpg",
     galeria: ["/familiar.jpg"],
    orden: 3,
  },
];
