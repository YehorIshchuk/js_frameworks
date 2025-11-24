<template>
  <div class="border p-4 bg-white shadow rounded">
    <h2 class="font-bold text-xl mb-2">Participants</h2>

    <table class="w-full border">
      <thead class="bg-gray-200">
        <tr class="border-b">
          <th class="p-2">Name</th>
          <th class="p-2">Email</th>
          <th class="p-2">Phone</th>
          <th class="p-2">Birthday</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(p,i) in participants" :key="i" class="border-b">
          <td class="p-2">{{ p.name }}</td>
          <td class="p-2">{{ p.email }}</td>
          <td class="p-2">{{ p.phone }}</td>
          <td class="p-2">{{ p.birthday }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
interface Participant {
  name: string
  email: string
  phone: string
  birthday: string
}

defineProps<{ participants: Participant[] }>()
</script>
