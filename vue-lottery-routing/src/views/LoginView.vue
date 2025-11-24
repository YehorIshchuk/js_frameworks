<template>
  <section class="app-card">
    <h1 class="app-card-title">Login</h1>

    <Form @submit="onSubmit" :validation-schema="schema">
      <div class="mb-3">
        <label class="form-label">Email</label>
        <Field
          name="email"
          type="email"
          class="form-control"
          :class="{ 'is-invalid': errors.email }"
        />
        <ErrorMessage name="email" class="invalid-feedback" />
      </div>

      <div class="mb-3">
        <label class="form-label">Password</label>
        <Field
          name="password"
          type="password"
          class="form-control"
          :class="{ 'is-invalid': errors.password }"
        />
        <ErrorMessage name="password" class="invalid-feedback" />
      </div>

      <p v-if="formError" class="text-danger">
        {{ formError }}
      </p>

      <AppButton type="submit">
        Login
      </AppButton>
    </Form>

    <p class="text-muted small mt-3 mb-0">
      Для тесту можна використати дані з <code>reqres.in</code>, наприклад:
      <br />
      email: <code>eve.holt@reqres.in</code>, password: <code>cityslicka</code>.
    </p>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Form, Field, ErrorMessage, useForm } from 'vee-validate'
import * as yup from 'yup'
import AppButton from '../components/ui/AppButton.vue'
import AuthRepository from '../repositories/AuthRepository'

const router = useRouter()
const route = useRoute()
const formError = ref<string | null>(null)

const schema = yup.object({
  email: yup.string().required('Email є обов'язковим').email('Некоректний email'),
  password: yup.string().required('Пароль є обов'язковим')
})

const { errors } = useForm({
  validationSchema: schema
})

async function onSubmit(values: { email: string; password: string }) {
  formError.value = null
  try {
    await AuthRepository.login({
      email: values.email,
      password: values.password
    })
    const redirect = (route.query.redirect as string) || '/'
    router.push(redirect)
  } catch (e) {
    console.error(e)
    formError.value = 'Не вдалося увійти. Перевірте email/пароль.'
  }
}
</script>

