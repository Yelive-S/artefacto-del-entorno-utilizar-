# Validador de Produccion Rural

## 1. Descripcion
Mini-solucion web que permite registrar datos basicos de produccion rural y validar si la informacion ingresada esta completa, es coherente y puede procesarse de forma confiable.

El artefacto esta construido con HTML, CSS y JavaScript. No requiere instalacion de dependencias.

## 2. Objetivo
Crear una herramienta sencilla de diagnostico que revise registros de produccion rural y muestre mensajes claros de error, advertencia o exito segun la calidad de los datos.

## 3. Estructura del proyecto
```text
artefacto-diagnostico-web/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## 4. Archivos principales
- `index.html`: estructura de la pagina, formulario principal, panel informativo e historial.
- `css/styles.css`: estilos visuales, diseno adaptable, tarjetas, formulario y estados de resultado.
- `js/app.js`: logica de validacion, boton limpiar, fecha automatica e historial temporal.

## 5. Como ejecutar
1. Abrir la carpeta `artefacto-diagnostico-web` en VS Code.
2. Abrir `index.html` en el navegador.
3. Tambien se puede ejecutar con la extension Live Server.

## 6. Reglas de validacion
- Todos los campos son obligatorios.
- El producto debe tener al menos dos caracteres.
- El responsable debe tener al menos tres caracteres.
- La cantidad debe ser numerica.
- La cantidad debe ser mayor que cero.
- La fecha no puede ser posterior al dia actual.
- Una cantidad mayor a `10000` genera advertencia porque puede ser un valor atipico.
- Si todo es correcto, el registro se agrega al historial.

## 7. Casos de prueba
| Caso | Datos ingresados | Resultado esperado |
| --- | --- | --- |
| Campos vacios | Falta uno o mas campos | Error: todos los campos son obligatorios |
| Cantidad no numerica | Cantidad invalida | Error: la cantidad debe ser un numero valido |
| Cantidad negativa o cero | `0` o valor menor que `0` | Error: la cantidad debe ser mayor que cero |
| Fecha futura | Fecha posterior al dia actual | Error: la fecha no puede ser posterior |
| Cantidad muy alta | Valor mayor a `10000` | Advertencia: cantidad elevada |
| Datos correctos | Todos los campos validos | Exito: registro valido y aparece en historial |

## 8. Evidencias
Las capturas de pantalla del funcionamiento se organizan en el archivo `EVIDENCIAS.md`.

## 9. Preguntas de reflexion final
1. Que error fue mas dificil de detectar durante el desarrollo?
   - El error mas dificil fue detectar las inconsistencias en la logica de validacion cuando se ingresaban cantidades muy altas. El sistema debia distinguir entre un valor invalido y un valor atipico que todavia pudiera ser correcto.

2. Que herramienta te ayudo mas a revisar el funcionamiento del proyecto?
   - La herramienta que mas ayudo fue el navegador web junto con la consola de desarrollador y Live Server, porque permitio probar el formulario rapidamente.

3. Por que es importante validar los datos antes de procesarlos?
   - Es importante porque evita que informacion incompleta, incorrecta o incoherente ingrese al sistema.

4. Que diferencia encontraste entre un error visible y un error logico?
   - Un error visible se nota directamente en la interfaz. Un error logico ocurre cuando el programa funciona visualmente, pero interpreta mal los datos.

5. Como podrias mejorar este artefacto en una siguiente version?
   - Se podria agregar almacenamiento local, exportacion a CSV, listas predefinidas de productos y validacion por tipo de unidad.

6. Como se relaciona esta actividad con la creacion de paginas web reales?
   - Se relaciona porque integra estructura HTML, diseno visual, interaccion con formularios, validacion de datos y pruebas de uso.
