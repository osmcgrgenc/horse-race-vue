import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import ControlPanel from '../../components/ControlPanel.vue'

describe('ControlPanel Component', () => {
  let store
  let mockActions

  beforeEach(() => {
    mockActions = {
      generateGameData: vi.fn(),
      startNextRound: vi.fn()
    }

    store = createStore({
      state: {
        isRunning: false,
        isGenerated: false,
        currentRound: -1
      },
      actions: mockActions
    })
  })

  it('should render control panel', () => {
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    expect(wrapper.find('.header').exists()).toBe(true)
    expect(wrapper.text()).toContain('TRI')
    expect(wrapper.text()).toContain('GRAVITY')
  })

  it('should call generateGameData when generate button clicked', async () => {
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    await wrapper.find('button').trigger('click')
    expect(mockActions.generateGameData).toHaveBeenCalled()
  })

  it('should disable start button when not generated', () => {
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    const startButton = wrapper.findAll('button')[1]
    expect(startButton.attributes('disabled')).toBeDefined()
  })

  it('should enable start button when generated', async () => {
    store.state.isGenerated = true
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    const startButton = wrapper.findAll('button')[1]
    expect(startButton.attributes('disabled')).toBeUndefined()
  })

  it('should show correct status badges', async () => {
    store.state.isGenerated = true
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    expect(wrapper.text()).toContain('Program Ready')

    store.state.isRunning = true
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('Race Live')
  })
})