<template>
  <button
    :type="type"
    class="btn"
    :class="buttonClass"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'primary' | 'secondary' | 'danger' | 'outline-secondary'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    type?: 'button' | 'submit'
  }>(),
  {
    variant: 'primary',
    type: 'button'
  }
)

const buttonClass = computed(() => {
  switch (props.variant) {
    case 'secondary':
      return 'btn-secondary'
    case 'danger':
      return 'btn-danger'
    case 'outline-secondary':
      return 'btn-outline-secondary'
    default:
      return 'btn-primary'
  }
})
</script>
