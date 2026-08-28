import { mount } from '@vue/test-utils'
import Sidebar from '../../src/components/Sidebar.vue'

describe('Sidebar', () => {
  it('adds open class and displays overlay when opened', () => {
    const wrapper = mount(Sidebar, { props: { isOpen: true } })
    expect(wrapper.find('aside').classes()).toContain('open')
    expect(wrapper.find('.overlay').exists()).toBe(true)
  })
  it('emits close when close button or overlay is clicked', async () => {
    const wrapper = mount(Sidebar, { props: { isOpen: true } })
    await wrapper.find('.close-btn').trigger('click')
    await wrapper.find('.overlay').trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(2)
  })
})
