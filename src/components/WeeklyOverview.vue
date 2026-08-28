<script setup>
import { computed } from "vue"

const props = defineProps({
  values: {
    type: Array,
    default: () => [42, 68, 54, 82, 61, 92, 74]
  }
})

const maxValue = computed(() => props.values.length ? Math.max(...props.values) : 0)
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
</script>

<template>
  <section class="panel chart-panel">
    <div class="panel-heading">
      <div>
        <h3>Weekly Overview</h3>
        <p>Project activity during the last 7 days</p>
      </div>
      <select aria-label="Chart period">
        <option>This week</option>
        <option>Last week</option>
      </select>
    </div>

    <div class="bar-chart">
      <div v-for="(value, index) in values" :key="index" class="bar-group">
        <div class="bar-track">
          <div class="bar" :style="{ height: `${maxValue ? (value / maxValue) * 100 : 0}%` }">
            <span>{{ value }}</span>
          </div>
        </div>
        <small>{{ days[index] }}</small>
      </div>
    </div>
  </section>
</template>