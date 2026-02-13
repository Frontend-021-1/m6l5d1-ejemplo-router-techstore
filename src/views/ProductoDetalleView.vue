<script setup>
import router from '@/router';

// javascript here
const volver = () => {
  router.go(-1)
}
</script>

<template>
  <div>
    <h1>Producto ID: {{ $route.params.codigo }}</h1>
    <button class="btn btn-outline-primary" @click="volver">Volver</button>

  </div>
</template>

<style scoped>
/* scoped styles here */
</style>