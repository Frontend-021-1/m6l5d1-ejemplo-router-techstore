<script setup>
const productos = [
  {
    nombre: 'Pan',
    id: 1
  },
  {
    nombre: 'Queso',
    id: 2
  },
  {
    nombre: 'Jamón',
    id: 3
  },
  {
    nombre: 'Salame',
    id: 4
  },
  {
    nombre: 'Palta',
    id: 5
  },
]


</script>

<template>
  <!-- content here -->
  <div>
    <h1>Productos</h1>
    <ul class="list-group">
      <li class="list-group-item" v-for="producto in productos" :key="producto.id">
        <RouterLink :to="`/productos/${producto.id}`">{{ producto.nombre }}</RouterLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* scoped styles here */
</style>