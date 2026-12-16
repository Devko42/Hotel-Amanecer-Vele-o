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
export const DCR_WHATSAPP_NUMBER = '573115671610';

// Datos iniciales de respaldo (se muestran mientras carga Supabase o si aún no lo configuras)
export const habitacionesDefault: Habitacion[] = [
  {
    id: 'estandar',
    nombre: 'Habitación Estándar',
    precio: 120000,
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
    imagen: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80',
    galeria: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    ],
    orden: 1,
  },
  {
    id: 'superior',
    nombre: 'Habitación Superior',
    precio: 165000,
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
    imagen: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
    galeria: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    ],
    orden: 2,
  },
  {
    id: 'familiar',
    nombre: 'Suite Familiar Amanecer Veleño',
    precio: 240000,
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
    imagen: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
    galeria: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
    ],
    orden: 3,
  },
];
