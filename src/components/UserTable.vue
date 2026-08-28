<script setup>
defineProps({
  users: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <section class="panel table-panel">
    <div class="panel-heading">
      <div>
        <h3>Team Performance</h3>
        <p>Overview of your active team members</p>
      </div>
      <button class="outline-btn">View team</button>
    </div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Member</th>
            <th>Role</th>
            <th>Projects</th>
            <th>Performance</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>
              <div class="member">
                <div class="avatar">{{ user.initials }}</div>
                <div>
                  <strong>{{ user.name }}</strong>
                  <span>{{ user.email }}</span>
                </div>
              </div>
            </td>
            <td>{{ user.role }}</td>
            <td>{{ user.projects }}</td>
            <td>
              <div class="performance">
                <div class="progress"><span :style="{ width: user.performance + '%' }"></span></div>
                <strong>{{ user.performance }}%</strong>
              </div>
            </td>
            <td><span class="status" :class="user.status.toLowerCase()">{{ user.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>