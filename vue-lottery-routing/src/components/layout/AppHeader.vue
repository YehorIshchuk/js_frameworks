<template>
  <header class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid app-container">
      <RouterLink to="/" class="navbar-brand">
        Vue Lottery
      </RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="mainNavbar" class="collapse navbar-collapse">
        <AppNavigation class="me-auto" />

        <div class="d-flex align-items-center gap-2">
          <span v-if="isAuth" class="text-light small me-2">
            Authenticated
          </span>
          <AppButton
            v-if="isAuth"
            variant="outline-secondary"
            size="sm"
            @click="handleLogout"
          >
            Logout
          </AppButton>
          <RouterLink
            v-else
            to="/login"
            class="btn btn-outline-light btn-sm"
          >
            Login
          </RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import AppNavigation from './AppNavigation.vue'
import AppButton from '../ui/AppButton.vue'
import AuthRepository from '../../repositories/AuthRepository'

const router = useRouter()

const isAuth = computed(() => AuthRepository.isAuthenticated())

function handleLogout() {
  AuthRepository.logout()
  router.push({ name: 'home' })
}
</script>

