<script setup>
defineProps({
  title: String,
  value: [String, Number],
  change: String,
  icon: String,
  positive: {
    type: Boolean,
    default: true
  }
})
</script>

<template>
  <article class="stat-card">
    <div class="stat-top">
      <span class="stat-icon">{{ icon }}</span>
      <span class="trend" :class="{ negative: !positive }">
        {{ positive ? "↗" : "↘" }} {{ change }}
      </span>
    </div>
    <p class="stat-title">{{ title }}</p>
    <h2>{{ value }}</h2>
    <small>Compared to last month</small>
  </article>
</template>