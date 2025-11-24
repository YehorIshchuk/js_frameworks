<template>
  <section class="app-card" v-if="user">
    <h1 class="app-card-title">
      User #{{ user.id }} – {{ user.first_name }} {{ user.last_name }}
    </h1>

    <div class="row">
      <div class="col-md-3 text-center mb-3">
        <img
          v-if="user.avatar"
          :src="user.avatar"
          alt="avatar"
          class="img-fluid rounded-circle mb-2"
        />
      </div>
      <div class="col-md-9">
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p class="text-muted mb-0">
          Це демо-дані з сервісу <code>reqres.in</code>, які використовуються для
          демонстрації динамічного маршруту <code>/users/:id</code>.
        </p>
      </div>
    </div>

    <div class="mt-3">
      <RouterLink to="/users" class="btn btn-outline-secondary btn-sm">
        ← Back to list
      </RouterLink>
    </div>
  </section>

  <section v-else class="app-card">
    <p class="text-muted mb-0">
      Завантаження даних користувача...
    </p>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { ApiUser } from '../repositories/types'
import UserRepository from '../repositories/UserRepository'

const route = useRoute()
const user = ref<ApiUser | null>(null)

async function loadUser() {
  const idParam = route.params.id
  const id = Number(idParam)
  if (!id) return

  try {
    user.value = await UserRepository.getUserById(id)
  } catch (e) {
    console.error('Failed to load user', e)
  }
}

onMounted(() => {
  loadUser()
})

watch(
  () => route.params.id,
  () => {
    loadUser()
  }
)
</script>

