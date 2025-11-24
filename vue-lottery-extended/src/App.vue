<template>
  <div class="app-container">
    <h1 class="mb-4">Vue Lottery App</h1>

    <WinnersBlock :participants="participants" />

    <RegistrationFormBlock
      :existing-emails="existingEmails"
      @add-participant="handleAddParticipant"
    />

    <ParticipantsTableBlock
      :participants="participants"
      @update-participant="handleUpdateParticipant"
      @delete-participant="handleDeleteParticipant"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import type { Participant } from './types'
import WinnersBlock from './components/lottery/WinnersBlock.vue'
import RegistrationFormBlock from './components/lottery/RegistrationFormBlock.vue'
import ParticipantsTableBlock from './components/lottery/ParticipantsTableBlock.vue'

const STORAGE_KEY = 'vue-lottery-participants'

const participants = ref<Participant[]>([])
const nextId = ref(1)

onMounted(() => {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Participant[]
      participants.value = parsed
      const maxId = parsed.reduce((max, p) => (p.id > max ? p.id : max), 0)
      nextId.value = maxId + 1
    } catch (e) {
      console.error('Failed to parse participants from localStorage', e)
    }
  }
})

watch(
  participants,
  (value) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true }
)

const existingEmails = computed(() => participants.value.map((p) => p.email.toLowerCase()))

interface NewParticipantPayload {
  name: string
  email: string
  phone: string
  birthday: string
}

function handleAddParticipant(payload: NewParticipantPayload) {
  participants.value.push({
    id: nextId.value++,
    ...payload
  })
}

function handleUpdateParticipant(updated: Participant) {
  const index = participants.value.findIndex((p) => p.id === updated.id)
  if (index !== -1) {
    participants.value[index] = { ...updated }
  }
}

function handleDeleteParticipant(id: number) {
  participants.value = participants.value.filter((p) => p.id !== id)
}
</script>
