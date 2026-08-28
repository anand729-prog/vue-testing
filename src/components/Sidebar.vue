<script setup>
defineProps({
  isOpen: Boolean
})

defineEmits(["close"])

const menuItems = [
  { icon: "⌂", label: "Dashboard", active: true },
  { icon: "◫", label: "Analytics", active: false },
  { icon: "◉", label: "Projects", active: false },
  { icon: "♙", label: "Team", active: false },
  { icon: "⚙", label: "Settings", active: false }
]
</script>

<template>
  <aside class="sidebar" :class="{ open: isOpen }">
    <div class="brand">
      <div class="brand-mark">V</div>
      <span>VueFlow</span>
      <button class="close-btn" @click="$emit('close')" aria-label="Close sidebar">×</button>
    </div>

    <nav class="nav-menu">
      <a
        v-for="item in menuItems"
        :key="item.label"
        href="#"
        class="nav-item"
        :class="{ active: item.active }"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        {{ item.label }}
      </a>
    </nav>

    <div class="sidebar-bottom">
      <div class="upgrade-card">
        <strong>Upgrade your plan</strong>
        <p>Unlock advanced analytics and more features.</p>
        <button>Upgrade</button>
      </div>

      <div class="user-mini">
        <div class="avatar">AS</div>
        <div>
          <strong>Anand Sharma</strong>
          <span>Frontend Developer</span>
        </div>
      </div>
    </div>
  </aside>

  <div v-if="isOpen" class="overlay" @click="$emit('close')"></div>
</template>