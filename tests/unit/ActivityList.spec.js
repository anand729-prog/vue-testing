import { mount } from '@vue/test-utils'
import ActivityList from '../../src/components/ActivityList.vue'

describe('ActivityList', () => {
  const activities = [{ id: 1, initials: 'RK', name: 'Rahul Kumar', action: 'completed a task.', time: '10 minutes ago', className: 'purple' }]
  it('renders every supplied activity', () => {
    const wrapper = mount(ActivityList, { props: { activities } })
    expect(wrapper.findAll('.activity-item')).toHaveLength(1)
    expect(wrapper.text()).toContain('Rahul Kumar')
  })
  it('handles an empty activity list', () => {
    expect(mount(ActivityList, { props: { activities: [] } }).findAll('.activity-item')).toHaveLength(0)
  })
})
