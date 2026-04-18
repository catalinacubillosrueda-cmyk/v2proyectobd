// main.js
const API_URL = 'http://localhost:3000/api';

let selectedVehicleType = 'carro';
let vehiculoEncontrado = null;

// PANTALLAS 
const InicioHTML = `
<div class="screen">
  <div class="header">
    <div></div>
    <div class="logo">Park<span>Easy</span></div>
    <div class="menu-btn">
      <img src="Images/home.png" alt="home">
    </div>
  </div>
  
  <div style="padding: 20px 0">
    <div class="menu-logo">
      <img src="Images/Logo.png">
    </div>
    <h1 class="title title-center">Bienvenido a<br>Park Easy</h1>
    
    <div class="login-card">
      <div class="input-group">
        <label class="input-label">Usuario</label>
        <input type="text" class="text-field" placeholder="Usuario" id="loginUser">
      </div>
      
      <div class="input-group">
        <label class="input-label">Contraseña</label>
        <input type="password" class="text-field" placeholder="Contraseña" id="loginPass">
      </div>
      
      <div class="button">
        <button class="btn btn-primary" onclick="login()">Ingresar</button>
      </div>
      
      <div class="link" style="text-align: center; margin-top: 10px">
        <a href="#" style="color: #004AA2" onclick="navigateTo('registro-vehiculo-carro'); return false;">Registrarse</a>
      </div>
    </div>
  </div>
</div>
`;

const MenuHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('inicio')">
      <img src="Images/flecha.png">
    </div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h2 class="section-title">Que deseas hacer</h2>
  <h2 class="section-sub">Si ya te registraste:</h2>
  
  <div class="menu-grid">
    <div class="menu-item" onclick="navigateTo('control-ingreso')">
      <div class="menu-icon"><img src="Images/entrar.png"></div>
      <div class="menu-text">Control de Ingreso</div>
    </div>
    <div class="menu-item" onclick="navigateTo('control-salida')">
      <div class="menu-icon"><img src="Images/salir.png"></div>
      <div class="menu-text">Control de Salida</div>
    </div>
  </div>

  <h2 class="section-sub">Consulta disponibilidad:</h2>
  <div class="menu-grid">
    <div class="menu-item" onclick="verCupos('carro')">
      <div class="vehicle-icon"><img src="Images/carro.png"></div>
      <div class="menu-text">Carro</div>
    </div>
    <div class="menu-item" onclick="verCupos('moto')">
      <div class="vehicle-icon"><img src="Images/moto.png"></div>
      <div class="menu-text">Moto</div>
    </div>
  </div>

  <div class="menu-grid">
    <div class="menu-item" onclick="navigateTo('historial')">
      <div class="menu-icon"><img src="Images/historial.png"></div>
      <div class="menu-text">Historial</div>
    </div>
  </div>
</div>
`;

const ControlIngresoHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h1 class="title title-center" style="margin-top: 20px">Control de Ingreso</h1>
  
  <div class="vehicle-grid">
    <div class="vehicle-option active" data-type="carro" onclick="selectVehicle(this, 'carro')">
      <div class="vehicle-icon"><img src="Images/carro.png"></div>
      <div class="vehicle-name">Carro</div>
    </div>
    <div class="vehicle-option" data-type="moto" onclick="selectVehicle(this, 'moto')">
      <div class="vehicle-icon"><img src="Images/moto.png"></div>
      <div class="vehicle-name">Moto</div>
    </div>
  </div>
  
  <div class="input-group">
    <label class="input-label">Numero de Placa</label>
    <input type="text" class="text-field" placeholder="Ej: ABC123" id="placaIngreso">
  </div>
  
  <div class="button">
    <button class="btn btn-primary" onclick="registrarIngreso()">Ingreso</button>
  </div>
</div>
`;

const ControlIngresoDatosHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('control-ingreso')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h1 class="title title-center" style="margin-top: 20px">Control de Ingreso</h1>
  
  <div class="vehicle-grid">
    <div class="vehicle-option active" data-type="carro" onclick="selectVehicle(this, 'carro')">
      <div class="vehicle-icon"><img src="Images/carro.png"></div>
      <div class="vehicle-name">Carro</div>
    </div>
    <div class="vehicle-option" data-type="moto" onclick="selectVehicle(this, 'moto')">
      <div class="vehicle-icon"><img src="Images/moto.png"></div>
      <div class="vehicle-name">Moto</div>
    </div>
  </div>
  
  <div class="input-group">
    <label class="input-label">Numero de Placa</label>
    <input type="text" class="text-field" placeholder="Ej: ABC123" id="placaIngreso2">
  </div>
  
  <div class="button">
    <button class="btn btn-primary" onclick="registrarIngreso()">Ingreso</button>
  </div>

  <h2 class="section-sub" style="margin-top: 20px">Resultados:</h2>
  <div id="resultadoIngreso"></div>
</div>
`;

const ControlSalidaHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h1 class="title title-center" style="margin-top: 20px">Control de Salida</h1>
  
  <div class="vehicle-grid">
    <div class="vehicle-option active" data-type="carro" onclick="selectVehicle(this, 'carro')">
      <div class="vehicle-icon"><img src="Images/carro.png"></div>
      <div class="vehicle-name">Carro</div>
    </div>
    <div class="vehicle-option" data-type="moto" onclick="selectVehicle(this, 'moto')">
      <div class="vehicle-icon"><img src="Images/moto.png"></div>
      <div class="vehicle-name">Moto</div>
    </div>
  </div>
  
  <div class="input-group">
    <label class="input-label">Numero de Placa</label>
    <input type="text" class="text-field" placeholder="Ej: ABC123" id="placaSalida">
  </div>
  
  <div class="button">
    <button class="btn btn-primary_salida" onclick="buscarVehiculoSalida()">Buscar</button>
  </div>
  
  <div id="infoSalida" style="margin: 20px 24px; display: none;"></div>
  
  <div class="button">
    <button class="btn btn-success" onclick="confirmarSalida()" style="display: none;" id="btnConfirmar">Confirmar Pago</button>
  </div>
</div>
`;

const ControlSalidaDatosHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('control-salida')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h1 class="title title-center" style="margin-top: 20px">Control de Salida</h1>
  
  <div id="detallesSalida"></div>
  
  <div class="button">
    <button class="btn btn-success" onclick="confirmarSalidaFinal()">Confirmar Pago</button>
  </div>
  <div class="button">
    <button class="btn btn-secondary" onclick="navigateTo('menu')">Cancelar</button>
  </div>
</div>
`;

const RegistroVehiculoHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h1 class="title title-center" style="margin-top: 20px">Registro de Vehiculo</h1>
  
  <div class="vehicle-grid">
    <div class="vehicle-option active" data-type="carro" onclick="selectVehicleRegistro(this, 'carro')">
      <div class="vehicle-icon"><img src="Images/carro.png"></div>
      <div class="vehicle-name">Carro</div>
    </div>
    <div class="vehicle-option" data-type="moto" onclick="selectVehicleRegistro(this, 'moto')">
      <div class="vehicle-icon"><img src="Images/moto.png"></div>
      <div class="vehicle-name">Moto</div>
    </div>
  </div>
  
  <div class="input-group">
    <label class="input-label">Placa</label>
    <input type="text" class="text-field" placeholder="Ej: ABC123" id="regPlaca">
  </div>
  
  <div class="input-group">
    <label class="input-label">Marca</label>
    <input type="text" class="text-field" placeholder="Ej: Toyota, Mazda, etc" id="regMarca">
  </div>
  
  <div class="input-group">
    <label class="input-label">Modelo</label>
    <input type="text" class="text-field" placeholder="Ej: 2020" id="regModelo">
  </div>
  
  <div class="input-group">
    <label class="input-label">Color</label>
    <input type="text" class="text-field" placeholder="Ej: Rojo, Azul, etc" id="regColor">
  </div>
  
  <div class="input-group">
    <label class="input-label">Nombre Completo</label>
    <input type="text" class="text-field" placeholder="Nombre completo" id="regNombre">
  </div>
  
  <div class="input-group">
    <label class="input-label">Cedula</label>
    <input type="text" class="text-field" placeholder="Numero de identificacion" id="regCedula">
  </div>
  
  <div class="button">
    <button class="btn btn-primary" onclick="registrarVehiculo()">Registrar Vehiculo</button>
  </div>
</div>
`;

const HistorialHTML = `
<div class="screen screen-white">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div class="menu-btn">✏️</div>
  </div>
  
  <h1 class="title" style="padding: 0 24px; margin-top: 20px">Historial</h1>
  
  <div style="padding: 0 24px; margin: 16px 0">
    <input type="text" class="text-field" placeholder="Buscar por placa..." id="searchHistorial">
  </div>
  
  <div id="historialList"></div>
</div>
`;

const SalidaExitosaHTML = `
<div class="screen screen-white">
  <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 40px">
    <div style="font-size: 80px; margin-bottom: 24px"></div>
    <h1 class="title title-center">Salida Exitosa</h1>
    <p class="subtitle" style="text-align: center">Gracias por usar Park Easy</p>
    
    <div class="card" style="width: 100%; margin: 20px 0" id="datosSalida">
      <div class="card-row"><span>Placa:</span><span id="exitosaPlaca">-</span></div>
      <div class="card-row"><span>Pago:</span><span id="exitosaPago">-</span></div>
    </div>
    
    <button class="btn btn-primary" onclick="navigateTo('menu')">Volver al Menu</button>
    <button class="btn btn-secondary" style="margin-top: 12px" onclick="navigateTo('inicio')">Cerrar Sesion</button>
  </div>
</div>
`;

const RechazoHTML = `
<div class="screen">
  <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 40px">
    <div style="font-size: 80px; margin-bottom: 24px">X</div>
    <h1 class="title title-center">Registro No Exitoso</h1>
    <p class="subtitle" style="text-align: center">No se pudo completar el registro</p>
    
    <div class="card" style="background: #FEF2F2; border: 1px solid #FEE2E2">
      <p style="text-align: center; color: #DC2626" id="errorMensaje">La placa ya existe en el sistema</p>
    </div>
    
    <div class="button">
      <button class="btn btn-primary" onclick="navigateTo('registro-vehiculo-carro')">Intentar de Nuevo</button>
    </div>
    <div class="button">
      <button class="btn btn-secondary" onclick="navigateTo('menu')">Volver al Menu</button>
    </div>
  </div>
</div>
`;

const CuposHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <h1 class="title title-center" id="tituloCupos">Cupos Carro</h1>
  <div id="cuposInfo" class="card" style="text-align: center; margin-top: 40px"></div>
  <div class="button">
    <button class="btn btn-secondary" onclick="navigateTo('menu')">Volver</button>
  </div>
</div>
`;

// LISTA DE PANTALLAS
const screens = {
  'inicio': InicioHTML,
  'menu': MenuHTML,
  'control-ingreso': ControlIngresoHTML,
  'control-ingreso-datos': ControlIngresoDatosHTML,
  'control-salida': ControlSalidaHTML,
  'control-salida-datos': ControlSalidaDatosHTML,
  'registro-vehiculo-carro': RegistroVehiculoHTML,
  'historial': HistorialHTML,
  'salida-exitosa': SalidaExitosaHTML,
  'rechazo': RechazoHTML,
  'cupos': CuposHTML
};

function navigateTo(screenName) {
  if (screens[screenName]) {
    document.getElementById('app').innerHTML = screens[screenName];
    if (screenName === 'historial') {
      cargarHistorial();
    }
  }
}

// FUNCIONES DE SELECCIÓN
function selectVehicle(element, type) {
  selectedVehicleType = type;
  const options = document.querySelectorAll('.vehicle-option');
  options.forEach(opt => opt.classList.remove('active'));
  element.classList.add('active');
}

function selectVehicleRegistro(element, type) {
  const options = document.querySelectorAll('.vehicle-option');
  options.forEach(opt => opt.classList.remove('active'));
  element.classList.add('active');
}

// ============ LOGIN ============
async function login() {
  const usuario = document.getElementById('loginUser')?.value;
  const contrasena = document.getElementById('loginPass')?.value;
  
  if (!usuario || !contrasena) {
    alert('Complete todos los campos');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario, contrasena })
    });
    
    const data = await response.json();
    
    if (data.success) {
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
      navigateTo('menu');
    } else {
      alert(data.error);
    }
  } catch (error) {
    alert('Error de conexión: ' + error.message);
  }
}

// ============ REGISTRAR INGRESO ============
async function registrarIngreso() {
  let placa = document.getElementById('placaIngreso')?.value;
  if (!placa) {
    placa = document.getElementById('placaIngreso2')?.value;
  }
  const tipo = selectedVehicleType;
  
  if (!placa || !tipo) {
    alert('Complete todos los campos');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/registrar-ingreso`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placa, tipo })
    });
    
    const data = await response.json();
    
    if (data.success) {
      alert(`Ingreso registrado exitosamente a las ${new Date(data.hora).toLocaleTimeString()}`);
      navigateTo('menu');
    } else {
      alert(data.error);
    }
  } catch (error) {
    alert('Error de conexión: ' + error.message);
  }
}

// ============ BUSCAR VEHÍCULO PARA SALIDA ============
async function buscarVehiculoSalida() {
  const placa = document.getElementById('placaSalida')?.value;
  
  if (!placa) {
    alert('Ingrese la placa');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/buscar-vehiculo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placa })
    });
    
    const data = await response.json();
    
    if (data.success) {
      vehiculoEncontrado = data.vehiculo;
      const infoDiv = document.getElementById('infoSalida');
      const btnConfirmar = document.getElementById('btnConfirmar');
      
      infoDiv.style.display = 'block';
      infoDiv.innerHTML = `
        <div class="card">
          <div class="card-title">Detalles del Vehiculo</div>
          <div class="card-row"><span>Placa:</span><span>${vehiculoEncontrado.placa}</span></div>
          <div class="card-row"><span>Tipo:</span><span>${vehiculoEncontrado.tipo}</span></div>
          <div class="card-row"><span>Hora ingreso:</span><span>${vehiculoEncontrado.horaIngreso}</span></div>
          <div class="card-row"><span>Tiempo:</span><span>${vehiculoEncontrado.tiempoHoras} horas</span></div>
          <div class="card-row"><span>Valor estimado:</span><span>$${vehiculoEncontrado.valorEstimado}</span></div>
        </div>
      `;
      btnConfirmar.style.display = 'block';
    } else {
      alert(data.error);
      vehiculoEncontrado = null;
    }
  } catch (error) {
    alert('Error de conexión: ' + error.message);
  }
}

// ============ CONFIRMAR SALIDA ============
async function confirmarSalida() {
  if (!vehiculoEncontrado) {
    alert('Primero busque el vehículo');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/registrar-salida`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placa: vehiculoEncontrado.placa })
    });
    
    const data = await response.json();
    
    if (data.success) {
      const exitosaHTML = screens['salida-exitosa'];
      document.getElementById('app').innerHTML = exitosaHTML;
      
      setTimeout(() => {
        const placaSpan = document.getElementById('exitosaPlaca');
        const pagoSpan = document.getElementById('exitosaPago');
        if (placaSpan) placaSpan.textContent = vehiculoEncontrado.placa;
        if (pagoSpan) pagoSpan.textContent = `$${data.valor}`;
      }, 10);
      
      vehiculoEncontrado = null;
    } else {
      alert(data.error);
    }
  } catch (error) {
    alert('Error de conexión: ' + error.message);
  }
}

async function confirmarSalidaFinal() {
  await confirmarSalida();
}

// ============ REGISTRAR VEHÍCULO ============
async function registrarVehiculo() {
  const placa = document.getElementById('regPlaca')?.value;
  const tipo = document.querySelector('.vehicle-option.active')?.getAttribute('data-type') || 'carro';
  const marca = document.getElementById('regMarca')?.value;
  const modelo = document.getElementById('regModelo')?.value;
  const color = document.getElementById('regColor')?.value;
  const nombre = document.getElementById('regNombre')?.value;
  const cedula = document.getElementById('regCedula')?.value;
  
  if (!placa || !marca || !modelo || !color || !nombre || !cedula) {
    alert('Complete todos los campos');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/registrar-vehiculo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placa, tipo, marca, modelo, color, nombre, cedula })
    });
    
    const data = await response.json();
    
    if (data.success) {
      alert('Vehículo registrado exitosamente');
      navigateTo('menu');
    } else {
      const rechazoHTML = screens['rechazo'];
      document.getElementById('app').innerHTML = rechazoHTML;
      setTimeout(() => {
        const errorSpan = document.getElementById('errorMensaje');
        if (errorSpan) errorSpan.textContent = data.error;
      }, 10);
    }
  } catch (error) {
    alert('Error de conexión: ' + error.message);
  }
}

// ============ CARGAR HISTORIAL ============
async function cargarHistorial() {
  try {
    const response = await fetch(`${API_URL}/historial`);
    const data = await response.json();
    
    const container = document.getElementById('historialList');
    if (container) {
      if (data.length === 0 || data.error) {
        container.innerHTML = '<div style="text-align: center; padding: 40px;">No hay registros</div>';
        return;
      }
      
      container.innerHTML = data.map(reg => `
        <div class="history-item">
          <div>
            <div class="history-date">${reg.placa} - ${reg.tipo_vehiculo}</div>
            <div style="font-size: 12px; color: #8B8B8B;">Ingreso: ${reg.hora_ingreso}</div>
            ${reg.hora_salida ? `<div style="font-size: 12px; color: #8B8B8B;">Salida: ${reg.hora_salida}</div>` : ''}
          </div>
          <div>
            ${reg.valor_pago ? `<div class="history-amount">$${reg.valor_pago}</div>` : ''}
            <div class="badge ${reg.estado === 'activo' ? 'badge-warning' : 'badge-success'}" style="font-size: 10px; margin-top: 4px;">${reg.estado === 'activo' ? 'ACTIVO' : 'FINALIZADO'}</div>
          </div>
        </div>
      `).join('');
    }
  } catch (error) {
    console.error('Error al cargar historial:', error);
  }
}

// ============ VER CUPOS ============
async function verCupos(tipo) {
  try {
    const response = await fetch(`${API_URL}/cupos`);
    const data = await response.json();
    const cupo = data.find(c => c.tipo_vehiculo === tipo);
    
    const cuposHTML = `
      <div class="screen">
        <div class="header">
          <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
          <div class="logo">Park<span>Easy</span></div>
          <div></div>
        </div>
        <h1 class="title title-center">Cupos ${tipo === 'carro' ? 'Carro' : 'Moto'}</h1>
        <div class="card" style="text-align: center; margin: 40px 24px">
          <div class="stat-number" style="font-size: 60px;">${cupo ? cupo.total - cupo.ocupados : 0}</div>
          <div class="stat-label">Cupos disponibles</div>
          <hr style="margin: 20px 0">
          <div class="card-row"><span>Total:</span><span>${cupo ? cupo.total : 0}</span></div>
          <div class="card-row"><span>Ocupados:</span><span>${cupo ? cupo.ocupados : 0}</span></div>
        </div>
        <div class="button">
          <button class="btn btn-secondary" onclick="navigateTo('menu')">Volver</button>
        </div>
      </div>
    `;
    document.getElementById('app').innerHTML = cuposHTML;
  } catch (error) {
    alert('Error al cargar cupos');
  }
}

document.addEventListener('DOMContentLoaded', function() {
  navigateTo('inicio');
});
