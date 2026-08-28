import { mount } from '@vue/test-utils'
import UserTable from '../../src/components/UserTable.vue'

describe('UserTable', () => {
  const users = [
    { id: 1, initials: 'RK', name: 'Rahul Kumar', email: 'rahul@example.com', role: 'Frontend Developer', projects: 8, performance: 92, status: 'Active' },
    { id: 2, initials: 'SK', name: 'Sneha Kumari', email: 'sneha@example.com', role: 'Project Manager', projects: 4, performance: 95, status: 'Away' }
  ]
  it('renders supplied users and status classes', () => {
    const wrapper = mount(UserTable, { props: { users } })
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    expect(wrapper.text()).toContain('Rahul Kumar')
    expect(wrapper.find('.status.away').exists()).toBe(true)
  })
  it('handles an empty users array', () => {
    expect(mount(UserTable, { props: { users: [] } }).findAll('tbody tr')).toHaveLength(0)
  })
})
