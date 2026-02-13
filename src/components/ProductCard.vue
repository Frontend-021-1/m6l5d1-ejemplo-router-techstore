<script setup>
// javascript here

const props = defineProps({
  producto: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="border p-4 rounded">
    <h1>{{ producto.nombre }}</h1>
    <p>{{ producto.descripcion }}</p>
  </div>
</template>

<style scoped>
/* scoped styles here */
</style>