const formulario = document.getElementById('formulario');
const resultado = document.getElementById('resultado');
const fechaInput = document.getElementById('fecha');
const historial = document.getElementById('historial');

const registros = [];

function obtenerFechaActualISO() {
  const hoy = new Date();
  const year = hoy.getFullYear();
  const month = String(hoy.getMonth() + 1).padStart(2, '0');
  const day = String(hoy.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function formatearFecha(fechaISO) {
  const fecha = new Date(`${fechaISO}T00:00:00`);

  return fecha.toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function limpiarTexto(texto) {
  return texto.trim().replace(/\s+/g, ' ');
}

function escaparHTML(texto) {
  return texto
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function mostrarMensaje(tipo, titulo, mensaje) {
  resultado.className = `resultado ${tipo}`;
  resultado.innerHTML = `<span class="result-status">${titulo}</span>${mensaje}`;
}

function actualizarHistorial() {
  if (registros.length === 0) {
    historial.innerHTML = '<tr><td colspan="3">Sin registros v&aacute;lidos todav&iacute;a.</td></tr>';
    return;
  }

  historial.innerHTML = registros.map((registro) => `
    <tr>
      <td>${escaparHTML(registro.producto)}</td>
      <td>${registro.cantidad} ${escaparHTML(registro.unidad)}</td>
      <td>${formatearFecha(registro.fecha)}</td>
    </tr>
  `).join('');
}

function reiniciarFormulario() {
  resultado.className = 'resultado';
  resultado.textContent = 'Complete el formulario para revisar el registro.';
  setTimeout(() => {
    fechaInput.value = obtenerFechaActualISO();
  }, 0);
}

function validarRegistro(datos) {
  if (!datos.producto || !datos.cantidadTexto || !datos.unidad || !datos.fecha || !datos.responsable) {
    return {
      tipo: 'error',
      titulo: 'Error de validaci\u00f3n',
      mensaje: 'Todos los campos son obligatorios.'
    };
  }

  if (datos.producto.length < 2) {
    return {
      tipo: 'error',
      titulo: 'Error de validaci\u00f3n',
      mensaje: 'El nombre del producto debe tener al menos dos caracteres.'
    };
  }

  if (datos.responsable.length < 3) {
    return {
      tipo: 'error',
      titulo: 'Error de validaci\u00f3n',
      mensaje: 'Ingrese un nombre de responsable m\u00e1s completo.'
    };
  }

  if (!Number.isFinite(datos.cantidad)) {
    return {
      tipo: 'error',
      titulo: 'Error de validaci\u00f3n',
      mensaje: 'La cantidad debe ser un n\u00famero v\u00e1lido.'
    };
  }

  if (datos.cantidad <= 0) {
    return {
      tipo: 'error',
      titulo: 'Error de validaci\u00f3n',
      mensaje: 'La cantidad debe ser mayor que cero.'
    };
  }

  if (new Date(`${datos.fecha}T00:00:00`) > new Date()) {
    return {
      tipo: 'error',
      titulo: 'Error de validaci\u00f3n',
      mensaje: 'La fecha no puede ser posterior al d\u00eda actual.'
    };
  }

  if (datos.cantidad > 10000) {
    return {
      tipo: 'advertencia',
      titulo: 'Cantidad elevada',
      mensaje: 'La cantidad ingresada es inusualmente alta. Verifique que el dato corresponda al registro real antes de procesarlo.'
    };
  }

  return null;
}

function obtenerDatosFormulario() {
  const cantidadTexto = document.getElementById('cantidad').value.trim();

  return {
    producto: limpiarTexto(document.getElementById('producto').value),
    cantidadTexto,
    cantidad: Number(cantidadTexto),
    unidad: limpiarTexto(document.getElementById('unidad').value),
    fecha: fechaInput.value,
    responsable: limpiarTexto(document.getElementById('responsable').value)
  };
}

fechaInput.max = obtenerFechaActualISO();
fechaInput.value = obtenerFechaActualISO();

formulario.addEventListener('reset', reiniciarFormulario);

formulario.addEventListener('submit', function (event) {
  event.preventDefault();

  const datos = obtenerDatosFormulario();
  const error = validarRegistro(datos);

  if (error) {
    mostrarMensaje(error.tipo, error.titulo, error.mensaje);
    return;
  }

  registros.unshift(datos);
  actualizarHistorial();

  mostrarMensaje(
    'exito',
    'Registro v\u00e1lido',
    `Producto: ${escaparHTML(datos.producto)}<br>Cantidad: ${datos.cantidad} ${escaparHTML(datos.unidad)}<br>Fecha: ${formatearFecha(datos.fecha)}<br>Responsable: ${escaparHTML(datos.responsable)}`
  );
});
