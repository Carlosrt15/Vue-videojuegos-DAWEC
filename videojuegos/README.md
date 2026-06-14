# 🎮 GameHub - Gestión de Videojuegos

Proyecto desarrollado con **Vue 3**, **Vue Router** y **JSON Server** para gestionar una biblioteca de videojuegos.

---

# 📋 Funcionalidades

La aplicación contará con las siguientes secciones:

- 🏠 Inicio
- 🎮 Videojuegos
- 🏢 Desarrolladoras
- ➕ Nuevo Videojuego
- ⭐ Valoraciones
- 🏆 Ranking

---

# 🏠 Inicio

Al acceder a la aplicación se mostrará una página de bienvenida.

## Contenido

Bienvenido a GameHub

Tu biblioteca personal de videojuegos.

## Ruta

```text
/
```

---

# 🎮 Videojuegos

Mostrar todos los videojuegos disponibles.

## Información a mostrar

- Título
- Género
- Desarrolladora
- Año de lanzamiento
- Personajes
- Media de valoraciones

## Datos necesarios

```text
/videojuegos
/generos
/desarrolladoras
```

## Conceptos Vue utilizados

- onMounted()
- ref()
- fetch()
- v-for
- computed()

---

# 🏢 Desarrolladoras

Se mostrará una lista de desarrolladoras.

Al seleccionar una desarrolladora se mostrarán sus videojuegos en un componente independiente.

## Información a mostrar

### Desarrolladora seleccionada

- Nombre

### Videojuegos asociados

- Título
- Género
- Año

## Conceptos Vue utilizados

- Props
- Componentes
- v-for
- @click

---

# ➕ Nuevo Videojuego

Formulario para añadir nuevos videojuegos.

## Campos

- Título
- Desarrolladora
- Género
- Año
- Personajes

## Personajes

El usuario introducirá los personajes separados por comas:

```text
Mario, Luigi, Peach, Bowser
```

Antes de guardar deberán convertirse en un array:

```javascript
personajes.value.split(",").map(p => p.trim())
```

### Resultado

```json
[
  "Mario",
  "Luigi",
  "Peach",
  "Bowser"
]
```

## Valoraciones iniciales

Todo videojuego nuevo comenzará con:

```json
{
  "valoraciones": []
}
```

## Guardado

```http
POST /videojuegos
```

---

# ⭐ Valoraciones

Permite añadir valoraciones a videojuegos existentes.

## Selección

- Videojuego

## Valoración

Radio buttons del 1 al 10.

```text
1 2 3 4 5 6 7 8 9 10
```

## Proceso

1. Buscar videojuego seleccionado.
2. Añadir nueva valoración al array.
3. Actualizar el videojuego.

### Ejemplo

```javascript
const juego = videojuegos.value.find(
  j => j.id == videojuego.value
)

juego.valoraciones.push(
  Number(valoracion.value)
)
```

## Actualización

```http
PUT /videojuegos/:id
```

---

# 🏆 Ranking

Mostrar los 5 videojuegos mejor valorados.

## Cálculo de la media

```javascript
const media =
  valoraciones.reduce(
    (a,b) => a + b,
    0
  ) / valoraciones.length
```

## Ordenación

```javascript
.sort(
  (a,b) => b.media - a.media
)
```

## Top 5

```javascript
.slice(0,5)
```

---

# 🌐 Rutas

| Ruta | Componente |
|--------|--------|
| / | InicioView |
| /videojuegos | VideojuegosView |
| /desarrolladoras | DesarrolladorasView |
| /nuevoVideojuego | NuevoVideojuegoView |
| /valoraciones | ValoracionesView |
| /ranking | RankingView |

---

# 🔥 Conceptos Vue Utilizados

## Navegación

```vue
<RouterLink to="/videojuegos">
  Videojuegos
</RouterLink>
```

```vue
<RouterView />
```

## Props

Padre → Hijo

```javascript
defineProps()
```

## Emit

Hijo → Padre

```javascript
emit()
```

## Directivas

```vue
v-for
v-if
v-show
v-model
```

## Eventos

```vue
@click
```

## Computed

```javascript
computed()
```

---

# 📡 Fetch API

## Obtener datos

```javascript
const respuesta = await fetch(url)
const datos = await respuesta.json()
```

## Insertar datos

```javascript
await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(objeto)
})
```

## Actualizar datos

```javascript
await fetch(url, {
  method: "PUT",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(objeto)
})
```

---

# 🗄️ JSON Server

## Iniciar servidor

```bash
npx json-server db.json
```

## URL

```text
http://localhost:3000
```

---

# ✅ Objetivos del ejercicio

- Practicar Vue Router.
- Trabajar con componentes y props.
- Consumir datos mediante fetch.
- Insertar y actualizar datos en JSON Server.
- Utilizar formularios con v-model.
- Trabajar con arrays y métodos como:
  - split()
  - push()
  - reduce()
  - sort()
  - slice()
- Calcular medias mediante computed.
- Crear una aplicación SPA completa con Vue 3.