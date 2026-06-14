import DesarrolladorasView from '@/views/DesarrolladorasView.vue'
import InicioView from '@/views/InicioView.vue'
import NuevoVideojuegoView from '@/views/NuevoVideojuegoView.vue'
import RankingView from '@/views/RankingView.vue'
import ValoracionesView from '@/views/ValoracionesView.vue'
import VideojuegosView from '@/views/VideojuegosView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'Inicio', component: InicioView},
    {path: '/Desarrolladoras', name: 'Desarrolladoras', component: DesarrolladorasView},
    {path: '/NuevoVideojuego', name: 'NuevoVideojuego', component: NuevoVideojuegoView},
    {path: '/Valoraciones', name: 'Valoraciones', component: ValoracionesView},
    {path: '/Ranking', name: 'Ranking', component: RankingView},
    {path: '/Videojuegos', name: 'Videojuegos', component: VideojuegosView},
  ],
})

export default router
