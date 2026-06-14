<script setup></script>

<template>

  <nav class="navbar">

    <div class="nav-links">

      <RouterLink to="/">Inicio</RouterLink>
      <RouterLink to="/videojuegos">Videojuegos</RouterLink>
      <RouterLink to="/desarrolladoras">Desarrolladoras</RouterLink>
      <RouterLink to="/nuevoVideojuego">Nuevo Videojuego</RouterLink>
      <RouterLink to="/valoraciones">Valoraciones</RouterLink>
      <RouterLink to="/ranking">Ranking</RouterLink>

    </div>

  </nav>

  <div class="contenido">
    <RouterView />
  </div>

</template>

<style scoped>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f8f9fa;
}

.navbar {
  background-color: #2c3e50;
  padding: 15px 0;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.nav-links {
  display: flex;
  justify-content: center;
  gap: 25px;
}

.nav-links a {
  text-decoration: none;
  color: white;
  font-weight: bold;
  padding: 8px 15px;
  border-radius: 5px;
  transition: 0.3s;
}

.nav-links a:hover {
  background-color: #34495e;
}

.nav-links a.router-link-active {
  background-color: #3498db;
}

.contenido {
  max-width: 1200px;
  margin: 30px auto;
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 0 8px rgba(0,0,0,0.1);
}

h1 {
  text-align: center;
  color: #2c3e50;
}

h2 {
  color: #34495e;
}

button {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background-color: #2980b9;
}

input,
select,
textarea {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 5px;
  width: 250px;
}

</style>
