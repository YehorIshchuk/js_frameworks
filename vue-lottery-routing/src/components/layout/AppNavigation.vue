<template>
  <ul class="navbar-nav" :class="$attrs.class">
    <li class="nav-item">
      <RouterLink to="/" class="nav-link">
        Home
      </RouterLink>
    </li>
    <li class="nav-item">
      <RouterLink to="/about" class="nav-link">
        About
      </RouterLink>
    </li>
    <li class="nav-item">
      <RouterLink to="/lottery" class="nav-link">
        Lottery
      </RouterLink>
    </li>
    <li class="nav-item">
      <RouterLink to="/users" class="nav-link">
        Users
      </RouterLink>
    </li>
    <li class="nav-item">
      <RouterLink to="/login" class="nav-link">
        Login
      </RouterLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

