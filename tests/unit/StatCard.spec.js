import { mount } from '@vue/test-utils'
import StatCard from '../../src/components/StatCard.vue'

describe('StatCard', () => {
  const props = { title: 'Total Projects', value: 24, change: '12.5%', icon: '◫', positive: true }
  it('renders the supplied title, value and change', () => {
    const wrapper = mount(StatCard, { props })
    expect(wrapper.text()).toContain('Total Projects')
    expect(wrapper.text()).toContain('24')
    expect(wrapper.text()).toContain('12.5%')
  })
  it('shows a negative trend when positive is false', () => {
    const wrapper = mount(StatCard, { props: { ...props, positive: false } })
    expect(wrapper.find('.trend').classes()).toContain('negative')
    expect(wrapper.find('.trend').text()).toContain('↘')
  })
})
