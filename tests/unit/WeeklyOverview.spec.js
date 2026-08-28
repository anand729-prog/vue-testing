import { mount } from '@vue/test-utils'
import WeeklyOverview from '../../src/components/WeeklyOverview.vue'

describe('WeeklyOverview', () => {
  it('renders a bar for each value', () => {
    const wrapper = mount(WeeklyOverview, { props: { values: [10, 20, 30] } })
    expect(wrapper.findAll('.bar-group')).toHaveLength(3)
    expect(wrapper.findAll('.bar')).toHaveLength(3)
    expect(wrapper.find('.bar').attributes('style')).toContain('height: 33.333')
  })
  it('does not produce invalid bar heights for an empty data set', () => {
    const wrapper = mount(WeeklyOverview, { props: { values: [] } })
    expect(wrapper.findAll('.bar')).toHaveLength(0)
  })
})
