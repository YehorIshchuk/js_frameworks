<template>
  <button
    :type="type"
    class="btn"
    :class="buttonClasses"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'primary' | 'secondary' | 'danger' | 'outline-secondary'
type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    type?: 'button' | 'submit' | 'reset'
    size?: Size
  }>(),
  {
    variant: 'primary',
    type: 'button',
    size: 'md'
  }
)

const buttonClasses = computed(() => {
  const classes: string[] = []

  switch (props.variant) {
    case 'secondary':
      classes.push('btn-secondary')
      break
    case 'danger':
      classes.push('btn-danger')
      break
    case 'outline-secondary':
      classes.push('btn-outline-secondary')
      break
    default:
      classes.push('btn-primary')
      break
  }

  if (props.size === 'sm') {
    classes.push('btn-sm')
  } else if (props.size === 'lg') {
    classes.push('btn-lg')
  }

  return classes.join(' ')
})
</script>

