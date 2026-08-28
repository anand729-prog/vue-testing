<script setup>
import StatCard from "../components/StatCard.vue"
import WeeklyOverview from "../components/WeeklyOverview.vue"
import ActivityList from "../components/ActivityList.vue"
import UserTable from "../components/UserTable.vue"

const stats = [
  { title: "Total Projects", value: "24", change: "12.5%", icon: "◫", positive: true },
  { title: "Active Tasks", value: "156", change: "8.2%", icon: "✓", positive: true },
  { title: "Team Members", value: "18", change: "4.1%", icon: "♙", positive: true },
  { title: "Completion Rate", value: "87.4%", change: "2.3%", icon: "↗", positive: false }
]

const activities = [
  { id: 1, initials: "RK", name: "Rahul Kumar", action: "completed the Dashboard UI task.", time: "10 minutes ago", className: "purple" },
  { id: 2, initials: "PS", name: "Priya Singh", action: "added a new project called Mobile App.", time: "35 minutes ago", className: "orange" },
  { id: 3, initials: "AM", name: "Aman Mishra", action: "commented on the API Integration task.", time: "1 hour ago", className: "blue" },
  { id: 4, initials: "SK", name: "Sneha Kumari", action: "updated the project documentation.", time: "2 hours ago", className: "green" }
]

const users = [
  { id: 1, initials: "RK", name: "Rahul Kumar", email: "rahul@example.com", role: "Frontend Developer", projects: 8, performance: 92, status: "Active" },
  { id: 2, initials: "PS", name: "Priya Singh", email: "priya@example.com", role: "UI/UX Designer", projects: 6, performance: 88, status: "Active" },
  { id: 3, initials: "AM", name: "Aman Mishra", email: "aman@example.com", role: "Backend Developer", projects: 5, performance: 76, status: "Active" },
  { id: 4, initials: "SK", name: "Sneha Kumari", email: "sneha@example.com", role: "Project Manager", projects: 4, performance: 95, status: "Away" }
]
</script>

<template>
  <div class="dashboard">
    <section class="stats-grid">
      <StatCard v-for="stat in stats" :key="stat.title" v-bind="stat" />
    </section>

    <section class="dashboard-grid">
      <WeeklyOverview />
      <ActivityList :activities="activities" />
    </section>

    <UserTable :users="users" />
  </div>
</template>