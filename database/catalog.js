// Catálogo de ejemplo. Fotografías de Unsplash (https://unsplash.com/license).
const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

const categories = ['Laptops', 'Monitores', 'Periféricos', 'Audio', 'Almacenamiento', 'Wearables'];

const products = [
  {
    nombre: 'Laptop Lenovo IdeaPad 5',
    precio: 2899.9,
    descripcion: 'Laptop de 15.6 pulgadas, Ryzen 7, 16 GB de RAM y SSD de 512 GB',
    category: 'Laptops',
    imageUrl: photo('1593642702821-c8da6771f0c6')
  },
  {
    nombre: 'Mouse Logitech MX Master 3S',
    precio: 399,
    descripcion: 'Mouse inalámbrico ergonómico con sensor de 8000 DPI',
    category: 'Periféricos',
    imageUrl: photo('1586349906319-48d20e9d17e5')
  },
  {
    nombre: 'Teclado mecánico Redragon Kumara',
    precio: 159.9,
    descripcion: 'Teclado compacto con switches rojos y retroiluminación',
    category: 'Periféricos',
    imageUrl: photo('1618384887929-16ec33fab9ef')
  },
  {
    nombre: 'Monitor LG UltraGear 27',
    precio: 1099,
    descripcion: 'Monitor IPS de 27 pulgadas, QHD y 144 Hz',
    category: 'Monitores',
    imageUrl: photo('1626218174358-7769486c4b79')
  },
  {
    nombre: 'Audífonos Sony WH-CH720N',
    precio: 449.9,
    descripcion: 'Audífonos Bluetooth con cancelación de ruido',
    category: 'Audio',
    imageUrl: photo('1618366712010-f4ae9c647dcb')
  },
  {
    nombre: 'Disco SSD Kingston NV2 1TB',
    precio: 289.5,
    descripcion: 'Unidad de estado sólido NVMe PCIe 4.0',
    category: 'Almacenamiento',
    imageUrl: photo('1756836857559-4c8161fe07f3')
  },
  {
    nombre: 'USB KINGSTOM 64GB',
    precio: 45,
    descripcion: 'Memoria USB 3.2 de 64 GB, compacta y resistente',
    category: 'Almacenamiento',
    imageUrl: photo('1551818014-7c8ace9c1b5c')
  },
  {
    nombre: 'Smartband Xiaomi Mi Band 9',
    precio: 199.9,
    descripcion: 'Pulsera inteligente con monitoreo de salud',
    category: 'Wearables',
    imageUrl: photo('1575311373937-040b8e1fd5b6')
  },
  {
    nombre: 'Apple Watch SE',
    precio: 1199,
    descripcion: 'Reloj inteligente con seguimiento de actividad y notificaciones',
    category: 'Wearables',
    imageUrl: photo('1546868871-7041f2a55e12')
  },
  {
    nombre: 'Monitor curvo gamer 32',
    precio: 1549,
    descripcion: 'Panel curvo de 32 pulgadas para una experiencia envolvente',
    category: 'Monitores',
    imageUrl: photo('1593640495253-23196b27a87f')
  },
  {
    nombre: 'Audífonos inalámbricos Studio',
    precio: 629,
    descripcion: 'Sonido de estudio, almohadillas suaves y 40 horas de batería',
    category: 'Audio',
    imageUrl: photo('1713926304458-b8e00dfa9911')
  },
  {
    nombre: 'Laptop Creator 14',
    precio: 4399,
    descripcion: 'Equipo ligero para diseño y desarrollo, con teclado retroiluminado',
    category: 'Laptops',
    imageUrl: photo('1611078489935-0cb964de46d6')
  }
];

module.exports = { categories, products };
