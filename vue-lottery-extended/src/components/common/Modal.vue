<template>
  <transition name="modal-fade">
    <div
      v-if="modelValue"
      class="modal-backdrop-custom"
      @click.self="close"
      tabindex="-1"
      ref="backdrop"
      @keyup.esc="onEsc"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div v-if="$slots.header" class="modal-header">
            <slot name="header" />
          </div>
          <div class="modal-body">
            <slot />
          </div>
          <div v-if="$slots.footer" class="modal-footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const backdrop = ref<HTMLElement | null>(null)

function close() {
  emit('update:modelValue', false)
}

function onEsc() {
  close()
}

onMounted(() => {
  if (props.modelValue && backdrop.value) {
    backdrop.value.focus()
  }
})

watch(
  () => props.modelValue,
  (value) => {
    if (value && backdrop.value) {
      backdrop.value.focus()
    }
  }
)
</script>
