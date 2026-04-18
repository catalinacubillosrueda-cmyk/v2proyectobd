-- database.sql
CREATE DATABASE IF NOT EXISTS parkeasy;
USE parkeasy;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuario VARCHAR(50) UNIQUE NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    nombre_completo VARCHAR(100),
    cedula VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de vehículos
CREATE TABLE IF NOT EXISTS vehiculos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    placa VARCHAR(10) UNIQUE NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    marca VARCHAR(50),
    modelo VARCHAR(20),
    color VARCHAR(30),
    usuario_id INT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Tabla de registros de parqueadero
CREATE TABLE IF NOT EXISTS registros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    placa VARCHAR(10) NOT NULL,
    tipo_vehiculo VARCHAR(20),
    hora_ingreso DATETIME NOT NULL,
    hora_salida DATETIME,
    estado ENUM('activo', 'finalizado') DEFAULT 'activo',
    valor_pago INT,
    usuario_id INT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Tabla de cupos
CREATE TABLE IF NOT EXISTS cupos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tipo_vehiculo VARCHAR(20) UNIQUE NOT NULL,
    total INT NOT NULL,
    ocupados INT DEFAULT 0
);

-- Insertar cupos iniciales
INSERT INTO cupos (tipo_vehiculo, total) VALUES 
('carro', 18),
('moto', 30)
ON DUPLICATE KEY UPDATE total = VALUES(total);

-- Insertar usuario de prueba (contraseña: admin123)
INSERT INTO usuarios (usuario, contrasena, nombre_completo, cedula) VALUES 
('admin', MD5('admin123'), 'Administrador', '1234567890')
ON DUPLICATE KEY UPDATE usuario = usuario;