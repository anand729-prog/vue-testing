import { mount } from '@vue/test-utils'
import Navbar from '../../src/components/Navbar.vue'

describe('Navbar', () => {
  it('renders dashboard heading', () => {
    expect(mount(Navbar).find('h1').text()).toBe('Dashboard')
  })
  it('emits toggle-sidebar when menu button is clicked', async () => {
    const wrapper = mount(Navbar)
    await wrapper.find('.menu-btn').trigger('click')
    expect(wrapper.emitted('toggle-sidebar')).toHaveLength(1)
  })
})
