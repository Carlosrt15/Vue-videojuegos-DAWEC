<script setup>
import { onMounted, ref } from "vue";

// Formulario
const titulo = ref("");
const desarrolladora = ref(0);
const genero = ref(0);
const ano = ref(0);
const personajes = ref('');


// Select

const desarrolladoras = ref([]);
const generos = ref([]);

onMounted(async () => {
  const respuestadesarrolladora = await fetch(
    "http://localhost:3000/desarrolladoras",
  );
  desarrolladoras.value = await respuestadesarrolladora.json();

  const respuestagenero = await fetch("http://localhost:3000/generos");
  generos.value = await respuestagenero.json();
});

// guardar formulario en json

const guardarVideojuego = async () => {
  const nuevoVideojuego = {
    titulo: titulo.value,
    idDesarrolladora: desarrolladora.value,
    idGenero: genero.value,
    anio: ano.value,
    personajes: personajes.value.split(",").map((p) => p.trim()),
    valoraciones: []
  };

  await fetch("http://localhost:3000/videojuegos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(nuevoVideojuego),
  });

  titulo.value = "";
  desarrolladora.value = 0;
  genero.value = 0;
  ano.value = 0;
  personajes.value = "";
  valoraciones.value = [];
};
</script>

<template>
  <h2>Añadir Videojuego</h2>

  <form>
    <label>Titulo</label>
    <input type="text" required v-model="titulo" /> <br /><br />

    <label>Desarrolladora</label>
    <select v-model="desarrolladora">
      <option v-for="d in desarrolladoras" :key="d.id" :value="d.id">
        {{ d.nombre }}
      </option></select
    ><br /><br />

    <label>Género</label>
    <select v-model="genero" required>
      <option v-for="g in generos" :key="g.id" :value="g.id">
        {{ g.nombre }}
      </option></select
    ><br /><br />

    <label>Año</label>
    <input type="number" required v-model="ano" /> <br /><br />

    <label>Personajes</label>
    <input type="text" required v-model="personajes" /> <br /><br />

    <button @click.prevent="guardarVideojuego">Guardar</button>
  </form>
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
