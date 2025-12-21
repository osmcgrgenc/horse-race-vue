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
    expect(wrapper.text()).toContain('Ready')

    store.state.isRunning = true
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('LIVE')
  })

  it('should show round badge when round is active', async () => {
    store.state.isGenerated = true
    store.state.currentRound = 2
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('R3')
  })

  it('should disable generate button when running', async () => {
    store.state.isRunning = true
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    const generateButton = wrapper.findAll('button')[0]
    expect(generateButton.attributes('disabled')).toBeDefined()
  })

  it('should disable start button when currentRound >= 5', async () => {
    store.state.isGenerated = true
    store.state.currentRound = 5
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    const startButton = wrapper.findAll('button')[1]
    expect(startButton.attributes('disabled')).toBeDefined()
  })

  it('should call startNextRound when start button clicked', async () => {
    store.state.isGenerated = true
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    const startButton = wrapper.findAll('button')[1]
    await startButton.trigger('click')
    expect(mockActions.startNextRound).toHaveBeenCalled()
  })

  it('should have proper accessibility attributes', () => {
    const wrapper = mount(ControlPanel, {
      global: { plugins: [store] }
    })
    expect(wrapper.find('[role="banner"]').exists()).toBe(true)
    expect(wrapper.find('[role="toolbar"]').exists()).toBe(true)
    expect(wrapper.find('[aria-label*="Game Status"]').exists()).toBe(true)
  })
})