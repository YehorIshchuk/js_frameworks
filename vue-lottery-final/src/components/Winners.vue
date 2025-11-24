<template>
  <div class="border p-4 rounded bg-white shadow">
    <h2 class="font-bold text-xl mb-2">Winners</h2>

    <div class="space-y-2">
      <div v-for="(w,i) in winners" :key="i" class="flex justify-between border p-2 rounded">
        <span>{{ w.name }}</span>
        <button class="text-red-500 font-bold" @click="remove(i)">x</button>
      </div>
    </div>

    <button class="mt-3 px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
      :disabled="winners.length>=3 || participants.length===0"
      @click="newWinner">
      New winner
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Participant {
  name: string
  email: string
  phone: string
  birthday: string
}

const props = defineProps<{ participants: Participant[] }>()
const winners = ref<Participant[]>([])

function newWinner() {
  const pool = props.participants.filter(p => !winners.value.includes(p))
  if (pool.length === 0) return
  const w = pool[Math.floor(Math.random() * pool.length)]
  winners.value.push(w)
}

function remove(i: number) {
  winners.value.splice(i, 1)
}
</script>
