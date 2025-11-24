<template>
  <div>
    <WinnersBlock :participants="participants" />

    <RegistrationFormBlock
      :existing-emails="existingEmails"
      @add-participant="handleAddParticipant"
    />

    <ParticipantsTableBlock :participants="participants" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { Participant } from '../lottery/types'
import WinnersBlock from '../components/lottery/WinnersBlock.vue'
import RegistrationFormBlock from '../components/lottery/RegistrationFormBlock.vue'
import ParticipantsTableBlock from '../components/lottery/ParticipantsTableBlock.vue'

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

const existingEmails = computed(() =>
  participants.value.map((p) => p.email.toLowerCase())
)

function handleAddParticipant(payload: {
  name: string
  email: string
  phone: string
  birthday: string
}) {
  participants.value.push({
    id: nextId.value++,
    ...payload
  })
}
</script>

