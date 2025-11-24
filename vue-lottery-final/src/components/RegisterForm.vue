<template>
  <form @submit.prevent="save" class="border p-4 rounded bg-white shadow space-y-3">
    <input v-model="name" class="input" placeholder="Name" required />
    <input v-model="email" class="input" placeholder="Email" required />
    <input v-model="phone" class="input" placeholder="Phone" required />
    <input v-model="birthday" type="date" class="input" required />

    <p v-if="error" class="text-red-500">{{ error }}</p>

    <button class="px-4 py-2 bg-green-600 text-white rounded">Save</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const emit = defineEmits(['add'])

const name = ref('')
const email = ref('')
const phone = ref('')
const birthday = ref('')
const error = ref('')

function save() {
  error.value = ''

  if (new Date(birthday.value) > new Date()) {
    error.value = 'Дата не може бути у майбутньому'
    return
  }

  const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
  const phoneRe = /^[0-9\-\+]{9,15}$/

  if (!emailRe.test(email.value)) {
    error.value = 'Некоректний email'
    return
  }

  if (!phoneRe.test(phone.value)) {
    error.value = 'Некоректний телефон'
    return
  }

  emit('add', { name: name.value, email: email.value, phone: phone.value, birthday: birthday.value })

  name.value = ''
  email.value = ''
  phone.value = ''
  birthday.value = ''
}
</script>

<style scoped>
.input { @apply border p-2 w-full rounded; }
</style>
