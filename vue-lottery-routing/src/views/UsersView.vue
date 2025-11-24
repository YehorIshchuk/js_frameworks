<template>
  <section class="app-card">
    <h1 class="app-card-title d-flex justify-content-between align-items-center">
      Users
      <AppButton size="sm" variant="outline-secondary" @click="fetchUsers">
        Refresh
      </AppButton>
    </h1>

    <p class="text-muted">
      Дані завантажуються з Users Fake API (<code>reqres.in</code>) через Repository.
    </p>

    <table class="table table-striped align-middle">
      <thead>
        <tr>
          <th>ID</th>
          <th>Avatar</th>
          <th>Full name</th>
          <th>Email</th>
          <th class="text-center">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="5" class="text-center text-muted">
            Завантаження...
          </td>
        </tr>
        <tr v-else-if="!users.length">
          <td colspan="5" class="text-center text-muted">
            Користувачів не знайдено.
          </td>
        </tr>
        <tr v-for="u in users" :key="u.id">
          <td>{{ u.id }}</td>
          <td>
            <img
              v-if="u.avatar"
              :src="u.avatar"
              alt="avatar"
              width="40"
              height="40"
              class="rounded-circle"
            />
          </td>
          <td>{{ u.first_name }} {{ u.last_name }}</td>
          <td>{{ u.email }}</td>
          <td class="text-center">
            <RouterLink :to="`/users/${u.id}`" class="btn btn-sm btn-outline-primary">
              View
            </RouterLink>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import AppButton from '../components/ui/AppButton.vue'
import UserRepository from '../repositories/UserRepository'
import type { ApiUser } from '../repositories/types'

const users = ref<ApiUser[]>([])
const loading = ref(false)

async function fetchUsers() {
  loading.value = true
  try {
    users.value = await UserRepository.getUsers()
  } catch (e) {
    console.error('Failed to fetch users', e)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchUsers()
})
</script>

