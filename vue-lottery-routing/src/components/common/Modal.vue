<template>
  <transition name="modal-fade">
    <div
      v-if="modelValue"
      class="modal-backdrop d-flex align-items-center justify-content-center"
      style="background-color: rgba(0, 0, 0, 0.45);"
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
import { onMounted, ref, watch } from 'vue'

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

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>

