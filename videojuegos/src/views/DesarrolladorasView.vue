<script setup>
import { onMounted, ref } from "vue";
import DetalleDesarrolladora from "@/components/DetalleDesarrolladora.vue";

const desarrolladoras = ref([]);
const videojuegos = ref([]);

const desarrolladoraSeleccionada = ref(null);

onMounted(async () => {
  const respuestaDesarrolladoras = await fetch("http://localhost:3000/desarrolladoras");
  desarrolladoras.value = await respuestaDesarrolladoras.json();
    

  

  const respuestaVideojuegos = await fetch("http://localhost:3000/videojuegos");

  videojuegos.value = await respuestaVideojuegos.json();
});

function seleccionarDesarrolladora(desarrolladora) {
  desarrolladoraSeleccionada.value = desarrolladora;
}
</script>

<template>
  <h2>Desarrolladoras</h2>

  <div class="contenedor">
    <div class="izquierda">
      <ul>
        <li v-for="d in desarrolladoras" :key="d.id">
          <button @click="seleccionarDesarrolladora(d)">
            {{ d.nombre }}
          </button>
        </li>
      </ul>
    </div>

    <div class="derecha">
      <DetalleDesarrolladora
        :desarrolladora="desarrolladoraSeleccionada"
        :videojuegos="videojuegos"
      />
    </div>
  </div>
</template>

<style scoped>
.contenedor {
  display: flex;
  gap: 30px;
}

.izquierda {
  width: 30%;
}

.derecha {
  width: 70%;
}

ul {
  list-style: none;
  padding: 0;
}

button {
  width: 100%;
  margin-bottom: 10px;
}
</style>
