<script setup>
import { onMounted, ref } from "vue";

const videojuegos = ref([]);
const desarrolladoras = ref([]);
const generos = ref([]);

onMounted(async () => {
  const respuestaVideojuegos = await fetch("http://localhost:3000/videojuegos");

  videojuegos.value = await respuestaVideojuegos.json();

  const respuestaDesarrolladoras = await fetch(
    "http://localhost:3000/desarrolladoras",
  );

  desarrolladoras.value = await respuestaDesarrolladoras.json();

  const respuestaGeneros = await fetch("http://localhost:3000/generos");
  generos.value = await respuestaGeneros.json();
});

</script>

<template>
  <h2>Lista videojuegos</h2>
  <ul>
    <li v-for="juego in videojuegos" :key="juego.id">
      <h3>{{ juego.titulo }}</h3>
      <p>
        Desarolladora:
        {{
          desarrolladoras.find((d) => d.id == juego.idDesarrolladora)?.nombre
        }}
      </p>

      <p>
        Género:
        {{ generos.find((g) => g.id == juego.idGenero)?.nombre }}
      </p>

      <p>
        Año:
        {{ juego.anio }}
      </p>

      <p>
        Personajes:
        {{ juego.personajes.join(", ") }}
      </p>

      <p>
        Media valoraciones:
        {{
          (
            juego.valoraciones.reduce((a, b) => a + b, 0) /
            juego.valoraciones.length
          ).toFixed(1)
        }}
      </p>

      <hr />
    </li>
  </ul>
</template>

<style scoped>
h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 25px;
}

form {
  width: 450px;
  margin: auto;
  padding: 25px;
  background-color: #f8f9fa;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

label {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
  color: #34495e;
}

input,
select {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
}

input:focus,
select:focus {
  outline: none;
  border-color: #3498db;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background-color: #2980b9;
}
</style>
