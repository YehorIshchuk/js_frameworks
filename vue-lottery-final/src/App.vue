<template>
  <div class="p-6 space-y-6 max-w-3xl mx-auto">
    <Winners :participants="participants" />
    <RegisterForm @add="addParticipant" />
    <ParticipantsTable :participants="participants" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Winners from './components/Winners.vue'
import RegisterForm from './components/RegisterForm.vue'
import ParticipantsTable from './components/ParticipantsTable.vue'

interface Participant {
  name: string
  email: string
  phone: string
  birthday: string
}

const participants = ref<Participant[]>([])

function addParticipant(p: Participant) {
  participants.value.push(p)
}
</script>
