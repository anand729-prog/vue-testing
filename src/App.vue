<script setup>
import { ref } from "vue"
import Sidebar from "./components/Sidebar.vue"
import Navbar from "./components/Navbar.vue"
import Dashboard from "./views/Dashboard.vue"

const sidebarOpen = ref(false)
const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}
</script>

<template>
  <div class="app-layout">
    <Sidebar :is-open="sidebarOpen" @close="sidebarOpen = false" />
    <div class="main-area">
      <Navbar @toggle-sidebar="toggleSidebar" />
      <main class="content">
        <Dashboard />
      </main>
    </div>
  </div>
</template>