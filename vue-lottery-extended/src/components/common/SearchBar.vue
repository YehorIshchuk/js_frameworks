<template>
  <div class="mb-3">
    <input
      v-model="query"
      type="text"
      class="form-control"
      :placeholder="placeholder"
      @input="onInput"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    placeholder?: string
  }>(),
  {
    placeholder: 'Пошук за ім&#39;ям...'
  }
)

const emit = defineEmits<{
  (e: 'filter-by-name', value: string): void
}>()

const query = ref('')

function onInput() {
  emit('filter-by-name', query.value)
}
</script>
