-- Datos de prueba para la tabla products.
-- La tabla la crea Sequelize al ejecutar el backend (npm run dev).
INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt) VALUES
('Laptop Lenovo IdeaPad 5', 2899.90, 'Laptop de 15.6 pulgadas, Ryzen 7, 16 GB de RAM y SSD de 512 GB', NOW(), NOW()),
('Mouse Logitech MX Master 3S', 399.00, 'Mouse inalámbrico ergonómico con sensor de 8000 DPI', NOW(), NOW()),
('Teclado mecánico Redragon Kumara', 159.90, 'Teclado compacto con switches rojos y retroiluminación', NOW(), NOW()),
('Monitor LG UltraGear 27', 1099.00, 'Monitor IPS de 27 pulgadas, QHD y 144 Hz', NOW(), NOW()),
('Audífonos Sony WH-CH720N', 449.90, 'Audífonos Bluetooth con cancelación de ruido', NOW(), NOW()),
('Disco SSD Kingston NV2 1TB', 289.50, 'Unidad de estado sólido NVMe PCIe 4.0', NOW(), NOW());
