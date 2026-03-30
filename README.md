# 🛒 Examen de JavaScript Frontend - Carrito de Compras

## 📝 Introducción

**Objetivo:** Desarrollar funcionalidades básicas de un carrito de compras utilizando JavaScript, DOM, eventos, localStorage, JSON y **fetch para consumir una API REST**.

Los datos de productos **no** se leen desde un archivo estático: se sirven desde una **API backend ya implementada con Express**. Tu trabajo es consumir esa API desde el frontend y completar el resto de la lógica del carrito.

## 🖥️ API Backend (ya proporcionada – no evaluada)

El proyecto incluye un servidor API en la carpeta `server/`. Debes **levantarlo antes** de trabajar en el frontend.

### Cómo iniciar la API

```bash
cd server
npm install
npm start
```

El servidor quedará en **http://localhost:3000**.

### Endpoint que debes usar

| Método | URL | Descripción |
|--------|-----|-------------|
| GET | `http://localhost:3000/api/productos` | Devuelve un objeto `{ "productos": [ ... ] }` con el listado de productos |

Cada producto tiene: `id`, `nombre`, `precio`, `categoria`, `imagen`, `stock`.

**Importante:** La API tiene CORS habilitado para que tu frontend pueda hacer `fetch()` desde el navegador. Debes usar esta URL en tu función `cargarProductos()` en lugar de cualquier archivo local.

## 📋 Temas evaluados
- **Manipulación del DOM** - Crear elementos dinámicamente
- **Eventos** - Manejar clicks y formularios  
- **Arrays** - Filtrar, mapear y reducir datos
- **LocalStorage** - Guardar y recuperar datos
- **JSON** - Parsear y manipular datos
- **Fetch** - **Cargar datos desde la API** (GET /api/productos)

## 📂 Archivos proporcionados

- **index.html:** Página principal (ya funcional)
- **carrito.html:** Página del carrito (ya funcional)
- **server/:** Backend Express con la API de productos (ya funcional; no modificar)
- **js/productos.js:** Archivo con TODOs a completar
- **js/carrito.js:** Archivo con TODOs a completar

> **Nota:** Ya no se usa `data/productos.json` desde el frontend. Los productos se obtienen únicamente desde la API.

## 🎯 Tareas a realizar 
### PARTE 1: Productos

**1.1 Cargar productos con fetch (10 puntos)**
- Completar función `cargarProductos()` 
- Usar **fetch** para obtener los datos desde la **API**: `GET http://localhost:3000/api/productos`
- La respuesta es un objeto `{ productos: [ ... ] }`. Guarda ese array y muestra los productos en el grid

**1.2 Mostrar productos en el DOM (15 puntos)**
- Completar función `mostrarProductos()`
- Crear tarjetas HTML para cada producto
- Mostrar nombre, precio e imagen

**1.3 Funcionalidad de carrito (20 puntos)**
- Completar función `agregarAlCarrito()`
- Guardar productos en localStorage como JSON
- Actualizar contador del carrito

### PARTE 2: Carrito 

**2.1 Cargar carrito desde localStorage (15 puntos)**
- Completar función `cargarCarrito()`
- Recuperar datos del localStorage
- Parsear JSON y mostrar productos

**2.2 Gestionar cantidades (15 puntos)**
- Completar función `cambiarCantidad()`
- Botones +/- para modificar cantidades
- Actualizar localStorage

**2.3 Calcular totales (15 puntos)**
- Completar función `actualizarResumenCompra()`
- Calcular subtotal usando reduce()
- Mostrar total en la interfaz

## ✅ Funcionalidades mínimas requeridas

1. ✅ Cargar productos desde la **API** (GET http://localhost:3000/api/productos) con fetch
2. ✅ Mostrar productos en grid con imagen, nombre y precio
3. ✅ Botón "Agregar al carrito" que funcione
4. ✅ Contador de productos en header del carrito
5. ✅ Página carrito que muestre productos guardados
6. ✅ Botones +/- para cambiar cantidades
7. ✅ Cálculo automático de subtotal y total

## 🚨 Restricciones de tiempo

- **No implementar:** Sistema de filtros complejo
- **No implementar:** Formulario de checkout
- **No implementar:** Validaciones avanzadas
- **No implementar:** Animaciones complejas

## 💡 Consejos importantes

1. **Lee todos los TODOs** antes de empezar
2. **Completa las funciones en orden** sugerido
3. **Usa console.log()** para debuggear
4. **Testea cada función** antes de continuar
5. **El HTML y CSS ya están listos** - enfócate en JS

## 🔧 Tecnologías permitidas

- **JavaScript ES6+** únicamente
- **Métodos de arrays:** map, filter, reduce, forEach
- **APIs nativas:** fetch, localStorage, JSON
- **DOM:** querySelector, createElement, appendChild

## 📚 Recursos permitidos

- Documentación MDN de JavaScript
- Consultas de sintaxis específica en internet

## ✅ Funcionalidades que se evaluarán

### Checklist de verificación:
- [ ] La API del servidor está levantada (npm start en la carpeta server)
- [ ] Productos se cargan desde la API usando fetch() a GET /api/productos
- [ ] Productos se muestran en grid con imagen, nombre y precio
- [ ] Botón "Agregar al carrito" funciona correctamente
- [ ] Contador del carrito se actualiza automáticamente
- [ ] Carrito muestra productos agregados desde localStorage
- [ ] Botones +/- modifican cantidades correctamente
- [ ] Se pueden eliminar productos del carrito
- [ ] Totales se calculan correctamente usando reduce()
- [ ] Datos persisten entre páginas usando localStorage
- [ ] No hay errores en la consola del navegador

## ⚠️ Aspectos importantes a considerar

### Métodos obligatorios que debes usar:
- **fetch()** - Para cargar productos desde la API (GET http://localhost:3000/api/productos)
- **find()** - Para buscar productos por ID
- **reduce()** - Para calcular totales y contar items
- **JSON.parse()** y **JSON.stringify()** - Para localStorage
- **createElement()** o **innerHTML** - Para crear elementos del DOM

### Errores que debes evitar:
- No manejar casos cuando localStorage está vacío
- No actualizar la interfaz después de modificar datos
- No usar los métodos de arrays requeridos
- Dejar errores de JavaScript en la consola
- No persistir datos entre páginas

## ⏱️ Distribución de tiempo sugerida

- **15 min:** Revisar código y planificar
- **30 min:** Completar funciones de productos  
- **30 min:** Completar funciones de carrito
- **15 min:** Testing y correcciones finales

## 💡 Consejos finales para el examen

1. **Lee todos los comentarios TODO** antes de empezar a programar
2. **Usa console.log()** frecuentemente para debuggear tus funciones
3. **Prueba cada función** individualmente antes de continuar
4. **Verifica localStorage** en las DevTools del navegador
5. **El HTML y CSS ya están completos** - enfócate solo en JavaScript
6. **Sigue el orden sugerido** de las funciones para evitar dependencias
7. **Consulta la documentación MDN** si necesitas sintaxis específica

¡Buena suerte con tu examen! 🍀

