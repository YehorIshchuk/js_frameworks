import { createRouter, createWebHistory, type NavigationGuardNext, type RouteLocationNormalized } from 'vue-router'
import AuthRepository from '../repositories/AuthRepository'

const HomeView = () => import('../views/HomeView.vue')
const AboutView = () => import('../views/AboutView.vue')
const LotteryView = () => import('../views/LotteryView.vue')
const LoginView = () => import('../views/LoginView.vue')
const UsersView = () => import('../views/UsersView.vue')
const UserDetailsView = () => import('../views/UserDetailsView.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/lottery', name: 'lottery', component: LotteryView, meta: { requiresAuth: true } },
    {
      path: '/users',
      name: 'users',
      component: UsersView,
      meta: { requiresAuth: true }
    },
    {
      path: '/users/:id',
      name: 'user-details',
      component: UserDetailsView,
      meta: { requiresAuth: true },
      props: true
    },
    { path: '/login', name: 'login', component: LoginView }
  ]
})

router.beforeEach((to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
  const isAuth = AuthRepository.isAuthenticated()

  if (to.meta.requiresAuth && !isAuth) {
    next({ name: 'login', query: { redirect: to.fullPath } })
    return
  }

  if (to.name === 'login' && isAuth) {
    next({ name: 'home' })
    return
  }

  next()
})

export default router

