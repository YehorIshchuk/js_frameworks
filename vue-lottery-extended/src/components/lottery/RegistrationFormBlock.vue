<template>
  <section class="card-block">
    <h2 class="card-block-title">Реєстрація нового учасника</h2>

    <form @submit.prevent="handleSubmit">
      <InputField
        v-model="name"
        label="Ім&#39;я"
        placeholder="Введіть ім&#39;я"
        :error="errors.name"
      />
      <InputField
        v-model="email"
        label="Email"
        type="email"
        placeholder="example@mail.com"
        :error="errors.email"
      />
      <InputField
        v-model="phone"
        label="Телефон"
        placeholder="+380..."
        :error="errors.phone"
      />
      <InputField
        v-model="birthday"
        label="Дата народження"
        type="date"
        :error="errors.birthday"
        :submit-on-enter="true"
        @enter="handleSubmit"
      />

      <p v-if="formError" class="text-danger mb-2">
        {{ formError }}
      </p>

      <AppButton type="submit">
        Зберегти
      </AppButton>
    </form>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import InputField from '../ui/InputField.vue'
import AppButton from '../ui/AppButton.vue'

const props = defineProps<{
  existingEmails: string[]
}>()

const emit = defineEmits<{
  (
    e: 'add-participant',
    payload: {
      name: string
      email: string
      phone: string
      birthday: string
    }
  ): void
}>()

const name = ref('')
const email = ref('')
const phone = ref('')
const birthday = ref('')
const formError = ref<string | null>(null)

const errors = reactive<{
  name: string | null
  email: string | null
  phone: string | null
  birthday: string | null
}>({
  name: null,
  email: null,
  phone: null,
  birthday: null
})

function validate(): boolean {
  formError.value = null
  errors.name = errors.email = errors.phone = errors.birthday = null

  if (!name.value.trim()) {
    errors.name = 'Ім&#39;я є обов&#39;язковим'
  }

  const emailValue = email.value.trim()
  if (!emailValue) {
    errors.email = 'Email є обов&#39;язковим'
  } else {
    const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
    if (!emailRe.test(emailValue)) {
      errors.email = 'Некоректний email'
    } else if (props.existingEmails.includes(emailValue.toLowerCase())) {
      errors.email = 'Користувач з таким email вже існує'
    }
  }

  const phoneValue = phone.value.trim()
  if (!phoneValue) {
    errors.phone = 'Телефон є обов&#39;язковим'
  } else {
    const phoneRe = /^[0-9\-\+]{9,15}$/
    if (!phoneRe.test(phoneValue)) {
      errors.phone = 'Некоректний телефон'
    }
  }

  if (!birthday.value) {
    errors.birthday = 'Дата народження є обов&#39;язковою'
  } else {
    const today = new Date()
    const birthDate = new Date(birthday.value)
    if (birthDate > today) {
      errors.birthday = 'Дата народження не може бути у майбутньому'
    }
  }

  const hasError = !!(errors.name || errors.email || errors.phone || errors.birthday)
  if (hasError) {
    formError.value = 'Будь ласка, виправте помилки у формі'
  }

  return !hasError
}

function resetForm() {
  name.value = ''
  email.value = ''
  phone.value = ''
  birthday.value = ''
  formError.value = null
  errors.name = errors.email = errors.phone = errors.birthday = null
}

function handleSubmit() {
  if (!validate()) {
    return
  }

  emit('add-participant', {
    name: name.value.trim(),
    email: email.value.trim(),
    phone: phone.value.trim(),
    birthday: birthday.value
  })

  resetForm()
}
</script>
