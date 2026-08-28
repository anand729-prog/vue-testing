import { mount } from '@vue/test-utils'
import Dashboard from '../../src/views/Dashboard.vue'

describe('Dashboard', () => {
  it('renders four statistic cards and the main dashboard sections', () => {
    const wrapper = mount(Dashboard)
    expect(wrapper.findAll('.stat-card')).toHaveLength(4)
    expect(wrapper.find('.chart-panel').exists()).toBe(true)
    expect(wrapper.find('.activity-panel').exists()).toBe(true)
    expect(wrapper.find('.table-panel').exists()).toBe(true)
  })
})
