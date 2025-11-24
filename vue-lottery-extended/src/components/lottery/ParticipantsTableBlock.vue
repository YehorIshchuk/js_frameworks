<template>
  <section class="card-block">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="card-block-title mb-0">Учасники</h2>
      <div class="btn-group">
        <AppButton
          variant="outline-secondary"
          @click="setSort('name')"
          title="Сортувати за ім&#39;ям"
        >
          A-Z
        </AppButton>
        <AppButton
          variant="outline-secondary"
          @click="setSort('birthday')"
          title="Сортувати за датою народження"
        >
          Date
        </AppButton>
      </div>
    </div>

    <SearchBar @filter-by-name="handleFilterByName" />

    <table class="table table-striped align-middle">
      <thead>
        <tr>
          <th>Ім&#39;я</th>
          <th>Email</th>
          <th>Телефон</th>
          <th>Дата народження</th>
          <th class="text-center">Редагування</th>
          <th class="text-center">Видалення</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!sortedAndFiltered.length">
          <td colspan="6" class="text-center text-muted">
            Немає учасників, додайте першого.
          </td>
        </tr>
        <tr v-for="p in sortedAndFiltered" :key="p.id">
          <td>{{ p.name }}</td>
          <td>{{ p.email }}</td>
          <td>{{ p.phone }}</td>
          <td>{{ p.birthday }}</td>
          <td class="text-center">
            <AppButton
              variant="outline-secondary"
              size="sm"
              @click="openEditModal(p)"
            >
              Редагувати
            </AppButton>
          </td>
          <td class="text-center">
            <AppButton
              variant="danger"
              size="sm"
              @click="openDeleteModal(p)"
            >
              Видалити
            </AppButton>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Edit modal -->
    <Modal v-model="isEditModalOpen">
      <template #header>
        <h5 class="modal-title">Редагування учасника</h5>
      </template>

      <template #default>
        <form @submit.prevent="handleUpdate">
          <InputField
            v-model="editName"
            label="Ім&#39;я"
            :error="editErrors.name"
          />
          <InputField
            v-model="editEmail"
            label="Email"
            type="email"
            :error="editErrors.email"
          />
          <InputField
            v-model="editPhone"
            label="Телефон"
            :error="editErrors.phone"
          />
          <InputField
            v-model="editBirthday"
            label="Дата народження"
            type="date"
            :error="editErrors.birthday"
          />
        </form>
        <p v-if="editFormError" class="text-danger mb-0">
          {{ editFormError }}
        </p>
      </template>

      <template #footer>
        <AppButton variant="secondary" @click="closeEditModal">
          Скасувати
        </AppButton>
        <AppButton type="button" @click="handleUpdate">
          Оновити дані
        </AppButton>
      </template>
    </Modal>

    <!-- Delete modal -->
    <Modal v-model="isDeleteModalOpen">
      <template #header>
        <h5 class="modal-title">Підтвердіть видалення</h5>
      </template>

      <template #default>
        <p v-if="participantToDelete">
          Ви дійсно бажаєте видалити учасника
          "<strong>{{ participantToDelete.name }}</strong>",
          "<strong>{{ participantToDelete.email }}</strong>"?
        </p>
      </template>

      <template #footer>
        <AppButton variant="secondary" @click="closeDeleteModal">
          Ні
        </AppButton>
        <AppButton variant="danger" @click="confirmDelete">
          Так
        </AppButton>
      </template>
    </Modal>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { Participant } from '../../types'
import AppButton from '../ui/AppButton.vue'
import InputField from '../ui/InputField.vue'
import Modal from '../common/Modal.vue'
import SearchBar from '../common/SearchBar.vue'

const props = defineProps<{
  participants: Participant[]
}>()

const emit = defineEmits<{
  (e: 'update-participant', value: Participant): void
  (e: 'delete-participant', id: number): void
}>()

const nameFilter = ref('')
const sortBy = ref<'name' | 'birthday' | null>(null)
const sortAsc = ref(true)

const isEditModalOpen = ref(false)
const isDeleteModalOpen = ref(false)

const participantToEdit = ref<Participant | null>(null)
const participantToDelete = ref<Participant | null>(null)

const editName = ref('')
const editEmail = ref('')
const editPhone = ref('')
const editBirthday = ref('')
const editFormError = ref<string | null>(null)

const editErrors = reactive<{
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

function openEditModal(p: Participant) {
  participantToEdit.value = { ...p }
  editName.value = p.name
  editEmail.value = p.email
  editPhone.value = p.phone
  editBirthday.value = p.birthday
  editFormError.value = null
  editErrors.name = editErrors.email = editErrors.phone = editErrors.birthday = null
  isEditModalOpen.value = true
}

function closeEditModal() {
  isEditModalOpen.value = false
}

function validateEdit(): boolean {
  editFormError.value = null
  editErrors.name = editErrors.email = editErrors.phone = editErrors.birthday = null

  if (!editName.value.trim()) {
    editErrors.name = 'Ім&#39;я є обов&#39;язковим'
  }

  const emailValue = editEmail.value.trim()
  if (!emailValue) {
    editErrors.email = 'Email є обов&#39;язковим'
  } else {
    const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
    if (!emailRe.test(emailValue)) {
      editErrors.email = 'Некоректний email'
    }
  }

  const phoneValue = editPhone.value.trim()
  if (!phoneValue) {
    editErrors.phone = 'Телефон є обов&#39;язковим'
  } else {
    const phoneRe = /^[0-9\-\+]{9,15}$/
    if (!phoneRe.test(phoneValue)) {
      editErrors.phone = 'Некоректний телефон'
    }
  }

  if (!editBirthday.value) {
    editErrors.birthday = 'Дата народження є обов&#39;язковою'
  } else {
    const today = new Date()
    const birthDate = new Date(editBirthday.value)
    if (birthDate > today) {
      editErrors.birthday = 'Дата народження не може бути у майбутньому'
    }
  }

  const hasError = !!(
    editErrors.name ||
    editErrors.email ||
    editErrors.phone ||
    editErrors.birthday
  )

  if (hasError) {
    editFormError.value = 'Будь ласка, виправте помилки у формі'
  }

  return !hasError
}

function handleUpdate() {
  if (!participantToEdit.value) return
  if (!validateEdit()) return

  const updated: Participant = {
    ...participantToEdit.value,
    name: editName.value.trim(),
    email: editEmail.value.trim(),
    phone: editPhone.value.trim(),
    birthday: editBirthday.value
  }

  emit('update-participant', updated)
  isEditModalOpen.value = false
}

function openDeleteModal(p: Participant) {
  participantToDelete.value = p
  isDeleteModalOpen.value = true
}

function closeDeleteModal() {
  isDeleteModalOpen.value = false
}

function confirmDelete() {
  if (participantToDelete.value) {
    emit('delete-participant', participantToDelete.value.id)
  }
  isDeleteModalOpen.value = false
}
</script>
