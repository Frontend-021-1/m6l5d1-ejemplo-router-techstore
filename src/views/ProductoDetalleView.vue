<script setup>
import router from '@/router';
import ProductCard from '@/components/ProductCard.vue';

// javascript here
const volver = () => {
  router.go(-1)
}
</script>

<template>
  <div class="my-4">
    <ProductCard :producto="{ nombre: $route.params.codigo, descripcion: 'Producto muy bonito' }" />
    <button class="btn btn-outline-primary mt-3" @click="volver">Volver</button>
  </div>
</template>

<style scoped>
/* scoped styles here */
</style>