# Calculadora Básica

Aplicación web monolítica de una calculadora básica desarrollada con Flask (backend) y HTML/CSS/JavaScript (frontend). Incluye las cuatro operaciones matemáticas fundamentales: suma, resta, multiplicación y división.

## Características

- ✅ Interfaz moderna y responsive
- ✅ Operaciones básicas: suma (+), resta (-), multiplicación (×), división (/)
- ✅ Validación de entrada y manejo de errores
- ✅ Soporte para entrada desde teclado
- ✅ Diseño adaptativo para móviles y tablets

## Requisitos Previos

- Python 3.7 o superior
- pip (gestor de paquetes de Python)

## Instalación

1. **Clonar o descargar el proyecto**

2. **Crear un entorno virtual (recomendado):**
   ```bash
   python -m venv venv
   ```

3. **Activar el entorno virtual:**
   
   En Windows:
   ```bash
   venv\Scripts\activate
   ```
   
   En Linux/Mac:
   ```bash
   source venv/bin/activate
   ```

4. **Instalar las dependencias:**
   ```bash
   pip install -r requirements.txt
   ```

## Uso

1. **Ejecutar la aplicación:**
   ```bash
   python app.py
   ```

2. **Abrir en el navegador:**
   - La aplicación estará disponible en: `http://localhost:5000`
   - También puedes acceder desde otros dispositivos en la misma red usando: `http://[tu-ip]:5000`

3. **Usar la calculadora:**
   - Haz clic en los números y operadores en la pantalla
   - O usa el teclado:
     - Números: 0-9
     - Operadores: +, -, *, /
     - Enter o =: Calcular
     - C o Escape: Limpiar
     - Backspace: Borrar último dígito

## Estructura del Proyecto

```
Proyecto/
│
├── app.py                 # Aplicación Flask principal
├── requirements.txt       # Dependencias del proyecto
├── README.md             # Este archivo
│
├── templates/
│   └── index.html        # Plantilla HTML principal
│
└── static/
    ├── style.css         # Estilos CSS
    └── script.js         # Lógica JavaScript del frontend
```

## API Endpoints

### POST /calculate

Realiza cálculos matemáticos.

**Request Body:**
```json
{
  "num1": 10,
  "num2": 5,
  "operation": "+"
}
```

**Response (Success):**
```json
{
  "success": true,
  "result": 15,
  "expression": "10 + 5"
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Mensaje de error"
}
```

## Tecnologías Utilizadas

- **Backend:** Flask (Python)
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Estilo:** CSS Grid, Flexbox, Gradientes

## Notas

- La aplicación está configurada para ejecutarse en modo debug, lo que facilita el desarrollo.
- La aplicación escucha en todas las interfaces (0.0.0.0) para permitir acceso desde otros dispositivos en la red local.
- Se incluye validación para evitar división por cero.

## Licencia

Este proyecto es de código abierto y está disponible para uso educativo y personal.

