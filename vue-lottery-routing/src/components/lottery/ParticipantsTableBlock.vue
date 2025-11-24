<template>
  <section class="app-card">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="app-card-title mb-0">Учасники</h2>
      <div class="btn-group">
        <AppButton
          variant="outline-secondary"
          size="sm"
          @click="setSort('name')"
        >
          A-Z
        </AppButton>
        <AppButton
          variant="outline-secondary"
          size="sm"
          @click="setSort('birthday')"
        >
          Date
        </AppButton>
      </div>
    </div>

    <SearchBar @filter-by-name="handleFilterByName" />

    <table class="table table-striped align-middle">
      <thead>
        <tr>
          <th>Ім'я</th>
          <th>Email</th>
          <th>Телефон</th>
          <th>Дата народження</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!sortedAndFiltered.length">
          <td colspan="4" class="text-center text-muted">
            Немає учасників, додайте першого.
          </td>
        </tr>
        <tr v-for="p in sortedAndFiltered" :key="p.id">
          <td>{{ p.name }}</td>
          <td>{{ p.email }}</td>
          <td>{{ p.phone }}</td>
          <td>{{ p.birthday }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Participant } from '../../lottery/types'
import AppButton from '../ui/AppButton.vue'
import SearchBar from '../common/SearchBar.vue'

const props = defineProps<{
  participants: Participant[]
}>()

const nameFilter = ref('')
const sortBy = ref<'name' | 'birthday' | null>(null)
const sortAsc = ref(true)

const sortedAndFiltered = computed(() => {
  let list = [...props.participants]

  if (nameFilter.value.trim()) {
    const q = nameFilter.value.trim().toLowerCase()
    list = list.filter((p) => p.name.toLowerCase().includes(q))
  }

  if (sortBy.value) {
    list.sort((a, b) => {
      let res = 0
      if (sortBy.value === 'name') {
        res = a.name.localeCompare(b.name, 'uk')
      } else if (sortBy.value === 'birthday') {
        res = a.birthday.localeCompare(b.birthday)
      }
      return sortAsc.value ? res : -res
    })
  }

  return list
})

function handleFilterByName(value: string) {
  nameFilter.value = value
}

function setSort(field: 'name' | 'birthday') {
  if (sortBy.value === field) {
    sortAsc.value = !sortAsc.value
  } else {
    sortBy.value = field
    sortAsc.value = true
  }
}
</script>

