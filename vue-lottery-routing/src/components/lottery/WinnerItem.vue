<template>
  <li class="list-group-item d-flex justify-content-between align-items-center">
    <span>{{ winner.name }} ({{ winner.email }})</span>
    <AppButton variant="outline-secondary" size="sm" @click="$emit('remove')">
      &times;
    </AppButton>
  </li>
</template>

<script setup lang="ts">
import type { Participant } from '../../lottery/types'
import AppButton from '../ui/AppButton.vue'

defineProps<{
  winner: Participant
}>()

defineEmits<{
  (e: 'remove'): void
}>()
</script>

