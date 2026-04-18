const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'parkeasy',
    waitForConnections: true,
    connectionLimit: 10
});

const promiseDb = db.promise();

// ============ LOGIN ============
app.post('/api/login', async (req, res) => {
    try {
        const { usuario, contrasena } = req.body;
        const [rows] = await promiseDb.query(
            'SELECT id, usuario, nombre_completo, cedula FROM usuarios WHERE usuario = ? AND contrasena = MD5(?)',
            [usuario, contrasena]
        );
        if (rows.length > 0) {
            res.json({ success: true, usuario: rows[0] });
        } else {
            res.json({ success: false, error: 'Usuario o contraseña incorrectos' });
        }
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});

// ============ REGISTRAR VEHÍCULO ============
app.post('/api/registrar-vehiculo', async (req, res) => {
    try {
        const { placa, tipo, marca, modelo, color, nombre, cedula } = req.body;
        const placaUpper = placa.toUpperCase();
        
        const [existing] = await promiseDb.query('SELECT id FROM vehiculos WHERE placa = ?', [placaUpper]);
        if (existing.length > 0) {
            return res.json({ success: false, error: 'La placa ya está registrada' });
        }
        
        let [user] = await promiseDb.query('SELECT id FROM usuarios WHERE cedula = ?', [cedula]);
        let usuarioId;
        
        if (user.length > 0) {
            usuarioId = user[0].id;
        } else {
            const [result] = await promiseDb.query(
                'INSERT INTO usuarios (usuario, contrasena, nombre_completo, cedula) VALUES (?, MD5(?), ?, ?)',
                [placaUpper, cedula, nombre, cedula]
            );
            usuarioId = result.insertId;
        }
        
        await promiseDb.query(
            'INSERT INTO vehiculos (placa, tipo, marca, modelo, color, usuario_id) VALUES (?, ?, ?, ?, ?, ?)',
            [placaUpper, tipo, marca, modelo, color, usuarioId]
        );
        
        res.json({ success: true, message: 'Vehículo registrado exitosamente' });
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});

// ============ REGISTRAR INGRESO ============
app.post('/api/registrar-ingreso', async (req, res) => {
    try {
        const { placa, tipo } = req.body;
        const placaUpper = placa.toUpperCase();
        const ahora = new Date();
        
        const [vehiculo] = await promiseDb.query('SELECT id FROM vehiculos WHERE placa = ?', [placaUpper]);
        if (vehiculo.length === 0) {
            return res.json({ success: false, error: 'Vehículo no registrado' });
        }
        
        const [activo] = await promiseDb.query(
            'SELECT id FROM registros WHERE placa = ? AND estado = "activo"',
            [placaUpper]
        );
        if (activo.length > 0) {
            return res.json({ success: false, error: 'El vehículo ya tiene un ingreso activo' });
        }
        
        await promiseDb.query(
            'INSERT INTO registros (placa, tipo_vehiculo, hora_ingreso, estado) VALUES (?, ?, ?, "activo")',
            [placaUpper, tipo, ahora]
        );
        
        await promiseDb.query(
            'UPDATE cupos SET ocupados = ocupados + 1 WHERE tipo_vehiculo = ?',
            [tipo]
        );
        
        res.json({ success: true, message: 'Ingreso registrado', hora: ahora });
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});

// ============ BUSCAR VEHÍCULO PARA SALIDA ============
app.post('/api/buscar-vehiculo', async (req, res) => {
    try {
        const { placa } = req.body;
        const placaUpper = placa.toUpperCase();
        
        const [rows] = await promiseDb.query(
            'SELECT placa, tipo_vehiculo, hora_ingreso FROM registros WHERE placa = ? AND estado = "activo"',
            [placaUpper]
        );
        
        if (rows.length > 0) {
            const ingreso = rows[0];
            const horaIngreso = new Date(ingreso.hora_ingreso);
            const ahora = new Date();
            const diffHoras = Math.max(1, Math.ceil((ahora - horaIngreso) / 3600000));
            const valorEstimado = diffHoras * 2000;
            
            res.json({
                success: true,
                vehiculo: {
                    placa: ingreso.placa,
                    tipo: ingreso.tipo_vehiculo,
                    horaIngreso: ingreso.hora_ingreso,
                    tiempoHoras: diffHoras,
                    valorEstimado: valorEstimado
                }
            });
        } else {
            res.json({ success: false, error: 'No hay ingreso activo para esta placa' });
        }
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});

// ============ REGISTRAR SALIDA ============
app.post('/api/registrar-salida', async (req, res) => {
    try {
        const { placa } = req.body;
        const placaUpper = placa.toUpperCase();
        const ahora = new Date();
        
        const [activo] = await promiseDb.query(
            'SELECT id, hora_ingreso, tipo_vehiculo FROM registros WHERE placa = ? AND estado = "activo"',
            [placaUpper]
        );
        
        if (activo.length === 0) {
            return res.json({ success: false, error: 'No hay ingreso activo' });
        }
        
        const registro = activo[0];
        const horaIngreso = new Date(registro.hora_ingreso);
        const horas = Math.max(1, Math.ceil((ahora - horaIngreso) / 3600000));
        const valor = horas * 2000;
        
        await promiseDb.query(
            'UPDATE registros SET hora_salida = ?, estado = "finalizado", valor_pago = ? WHERE id = ?',
            [ahora, valor, registro.id]
        );
        
        await promiseDb.query(
            'UPDATE cupos SET ocupados = ocupados - 1 WHERE tipo_vehiculo = ?',
            [registro.tipo_vehiculo]
        );
        
        res.json({ success: true, message: 'Salida registrada', valor, horas });
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});

// ============ OBTENER HISTORIAL ============
app.get('/api/historial', async (req, res) => {
    try {
        const [rows] = await promiseDb.query(
            `SELECT placa, tipo_vehiculo, 
             DATE_FORMAT(hora_ingreso, '%d/%m/%Y %H:%i') as hora_ingreso,
             DATE_FORMAT(hora_salida, '%d/%m/%Y %H:%i') as hora_salida,
             valor_pago, estado 
             FROM registros 
             ORDER BY hora_ingreso DESC 
             LIMIT 20`
        );
        res.json(rows);
    } catch (error) {
        res.json({ error: error.message });
    }
});

// ============ OBTENER CUPOS ============
app.get('/api/cupos', async (req, res) => {
    try {
        const [rows] = await promiseDb.query('SELECT * FROM cupos');
        res.json(rows);
    } catch (error) {
        res.json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor Park Easy corriendo en http://localhost:${PORT}`);
});