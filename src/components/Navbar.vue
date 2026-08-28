<script setup>
defineEmits(["toggle-sidebar"])
</script>

<template>
  <header class="navbar">
    <button class="menu-btn" @click="$emit('toggle-sidebar')" aria-label="Open menu">
      ☰
    </button>

    <div class="page-title">
      <h1>Dashboard</h1>
      <p>Welcome back! Here's what's happening today.</p>
    </div>

    <div class="navbar-actions">
      <button class="notification" aria-label="Notifications">
        ♧
        <span></span>
      </button>
      <div class="profile">
        <div class="avatar">AS</div>
        <div class="profile-info">
          <strong>Anand Sharma</strong>
          <small>Administrator</small>
        </div>
        <span class="chevron">⌄</span>
      </div>
    </div>
  </header>
</template>