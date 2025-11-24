<template>
  <div class="mb-3">
    <label v-if="label" class="form-label">
      {{ label }}
    </label>
    <input
      :type="type"
      class="form-control"
      :class="{ 'is-invalid': error }"
      :placeholder="placeholder"
      :value="modelValue"
      @input="onInput"
      @keyup.enter="onEnter"
      v-bind="$attrs"
    />
    <div v-if="error" class="invalid-feedback">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: string
    label?: string
    type?: string
    placeholder?: string
    error?: string | null
    submitOnEnter?: boolean
  }>(),
  {
    type: 'text',
    placeholder: '',
    error: null,
    submitOnEnter: false
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'enter'): void
}>()

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

function onEnter() {
  if (props.submitOnEnter) {
    emit('enter')
  }
}
</script>

