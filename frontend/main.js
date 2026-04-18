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