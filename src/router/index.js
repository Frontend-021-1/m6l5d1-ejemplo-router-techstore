import { createRouter, createWebHistory } from 'vue-router';
import InicioView from '@/views/InicioView.vue';
import ProductosView from '@/views/ProductosView.vue';
import ProductoDetalleView from '@/views/ProductoDetalleView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: InicioView },
    { path: '/productos', component: ProductosView },
    { path: '/productos/:codigo', component: ProductoDetalleView },
  ],
});

export default router;
