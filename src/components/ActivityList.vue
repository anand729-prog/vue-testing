<script setup>
defineProps({
  activities: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <section class="panel activity-panel">
    <div class="panel-heading">
      <div>
        <h3>Recent Activity</h3>
        <p>Latest updates from your workspace</p>
      </div>
      <button class="text-btn">View all</button>
    </div>

    <div class="activity-list">
      <div v-for="activity in activities" :key="activity.id" class="activity-item">
        <div class="activity-avatar" :class="activity.className">{{ activity.initials }}</div>
        <div class="activity-content">
          <p><strong>{{ activity.name }}</strong> {{ activity.action }}</p>
          <span>{{ activity.time }}</span>
        </div>
      </div>
    </div>
  </section>
</template>