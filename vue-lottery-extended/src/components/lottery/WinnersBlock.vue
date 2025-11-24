<template>
  <section class="card-block">
    <h2 class="card-block-title">Переможці</h2>

    <ul class="list-group mb-3" v-if="winners.length">
      <WinnerItem
        v-for="w in winners"
        :key="w.id"
        :winner="w"
        @remove="removeWinner(w.id)"
      />
    </ul>
    <p v-else class="text-muted">Ще немає переможців.</p>

    <AppButton
      :disabled="!canAddWinner"
      @click="pickWinner"
    >
      New winner
    </AppButton>
    <span class="ms-2 text-muted">
      {{ winners.length }} / 3
    </span>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Participant } from '../../types'
import WinnerItem from './WinnerItem.vue'
import AppButton from '../ui/AppButton.vue'

const props = defineProps<{
  participants: Participant[]
}>()

const winners = ref<Participant[]>([])

const canAddWinner = computed(() => {
  return winners.value.length < 3 && props.participants.length > 0
})

function pickWinner() {
  if (!canAddWinner.value) return

  const pool = props.participants.filter(
    (p) => !winners.value.some((w) => w.id === p.id)
  )

  if (!pool.length) return

  const randomIndex = Math.floor(Math.random() * pool.length)
  const winner = pool[randomIndex]
  winners.value.push(winner)
}

function removeWinner(id: number) {
  winners.value = winners.value.filter((w) => w.id !== id)
}
</script>
