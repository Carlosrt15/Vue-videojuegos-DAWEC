<script setup>
const props = defineProps({
  desarrolladora: Object,

  videojuegos: Array,
});
</script>

<template>
  <div v-if="desarrolladora">
    <h3>
      {{ desarrolladora.nombre }}
    </h3>

    <ul>
      <li
        v-for="juego in videojuegos.filter(
          (j) => j.idDesarrolladora == desarrolladora.id,
        )"
        :key="juego.id"
      >
        <strong>
          {{ juego.titulo }}
        </strong>

        <br />

        Año:

        {{ juego.anio }}
      </li>
    </ul>
  </div>

  <div v-else>
    <h3>Seleccione una desarrolladora</h3>
  </div>
</template>
