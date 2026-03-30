# Rúbricas de evaluación - Examen Carrito de Compras (Frontend)

Este documento describe cómo se evalúa el examen. El enunciado y las tareas están en [README.md](README.md).

---

## PARTE 1: Página de Productos (45 puntos)

### 1.1 Función `cargarProductos()` - 10 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **Uso de fetch()** | 3 pts | Implementa fetch a la URL de la API (GET /api/productos) correctamente |
| **Manejo de promesas** | 3 pts | Usa .then()/.catch() o async/await adecuadamente |
| **Conversión a JSON** | 2 pts | Aplica .json() o response.json() |
| **Llamada a mostrarProductos()** | 2 pts | Ejecuta función para mostrar productos |

**Niveles de evaluación:**
- ✅ **Excelente (9-10 pts):** Función completa, sin errores, maneja excepciones
- ✅ **Bueno (7-8 pts):** Función funciona pero falta manejo de errores
- ✅ **Regular (5-6 pts):** Función parcialmente implementada
- ❌ **Deficiente (0-4 pts):** No implementa fetch o no funciona

---

### 1.2 Función `mostrarProductos()` - 15 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **Limpieza del DOM** | 2 pts | Limpia contenido anterior del grid |
| **Uso de createElement/innerHTML** | 5 pts | Crea elementos HTML dinámicamente |
| **Mostrar datos del producto** | 4 pts | Imagen, nombre y precio visibles |
| **Botones funcionales** | 4 pts | onclick="agregarAlCarrito(id)" funciona |

**Niveles de evaluación:**
- ✅ **Excelente (13-15 pts):** Todos los productos se muestran correctamente
- ✅ **Bueno (10-12 pts):** Productos se muestran pero falta algún dato
- ✅ **Regular (7-9 pts):** Muestra productos básicos sin formato
- ❌ **Deficiente (0-6 pts):** No muestra productos o genera errores

---

### 1.3 Función `agregarAlCarrito()` - 20 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **Uso de find()** | 3 pts | Busca producto por ID correctamente |
| **Lógica de existencia** | 4 pts | Verifica si producto ya está en carrito |
| **Manejo de cantidades** | 4 pts | Incrementa cantidad o agrega nuevo |
| **localStorage con JSON** | 5 pts | Guarda/lee datos con stringify/parse |
| **Actualizar contador** | 4 pts | Llama a actualizarContadorCarrito() |

**Niveles de evaluación:**
- ✅ **Excelente (18-20 pts):** Funcionalidad completa, maneja todos los casos
- ✅ **Bueno (14-17 pts):** Funciona pero no maneja duplicados
- ✅ **Regular (10-13 pts):** Agrega productos pero no persiste datos
- ❌ **Deficiente (0-9 pts):** No funciona o genera errores

---

## PARTE 2: Página del Carrito (55 puntos)

### 2.1 Función `cargarCarrito()` - 15 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **localStorage.getItem()** | 3 pts | Obtiene datos del localStorage |
| **JSON.parse()** | 4 pts | Convierte string a array correctamente |
| **Manejo de datos vacíos** | 3 pts | Inicializa array vacío si no hay datos |
| **Llamadas de actualización** | 5 pts | Ejecuta mostrarProductos() y actualizarResumen() |

---

### 2.2 Función `mostrarProductosCarrito()` - 15 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **Limpieza del DOM** | 2 pts | Limpia lista anterior |
| **Manejo de carrito vacío** | 3 pts | Muestra mensaje cuando no hay productos |
| **Creación de elementos** | 5 pts | Genera HTML para cada producto |
| **Botones con onclick** | 5 pts | Botones +/- y eliminar funcionan |

---

### 2.3 Función `cambiarCantidad()` - 15 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **Validación de índice** | 3 pts | Verifica que el índice sea válido |
| **Cálculo de nueva cantidad** | 3 pts | Suma/resta cantidad correctamente |
| **Manejo de cantidad <= 0** | 3 pts | Elimina producto si cantidad es 0 |
| **Actualización localStorage** | 3 pts | Guarda cambios en localStorage |
| **Actualización interfaz** | 3 pts | Refresca vista del carrito |

---

### 2.4 Función `actualizarResumenCompra()` - 10 puntos

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| **reduce() para subtotal** | 4 pts | Calcula precio total con reduce() |
| **reduce() para contar items** | 3 pts | Cuenta total de productos |
| **Actualización del DOM** | 3 pts | Muestra totales en la interfaz |

---

## Resumen por categorías

| Categoría | Puntos | Desglose |
|-----------|--------|----------|
| **JavaScript Básico** | 40 pts | Fetch API (10), Manipulación DOM (15), Eventos (15) |
| **Manejo de Datos** | 35 pts | Arrays (15), JSON (10), localStorage (10) |
| **Funcionalidades** | 25 pts | Persistencia (10), Interactividad (10), Cálculos (5) |
| **TOTAL** | **100 pts** | |

---

## Checklist de verificación (corrección)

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
