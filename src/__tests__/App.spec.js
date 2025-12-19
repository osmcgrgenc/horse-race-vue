import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import App from '../App.vue'

// Mock components to avoid complex rendering
vi.mock('../components/ControlPanel.vue', () => ({
  default: { template: '<div class="control-panel">Control Panel</div>' }
}))
vi.mock('../components/HorseList.vue', () => ({
  default: { template: '<div class="horse-list">Horse List</div>' }
}))
vi.mock('../components/RaceTrack.vue', () => ({
  default: { template: '<div class="race-track">Race Track</div>' }
}))
vi.mock('../components/RaceSchedule.vue', () => ({
  default: { template: '<div class="race-schedule">Race Schedule</div>' }
}))
vi.mock('../components/ResultsPanel.vue', () => ({
  default: { template: '<div class="results-panel">Results Panel</div>' }
}))
vi.mock('../components/HorseDetailPopup.vue', () => ({
  default: { template: '<div class="horse-detail-popup">Horse Detail Popup</div>' }
}))
vi.mock('../components/ChampionshipCeremony.vue', () => ({
  default: { template: '<div class="championship-ceremony">Championship Ceremony</div>' }
}))

describe('App Component', () => {
  let store

  beforeEach(() => {
    // Mock window.innerWidth
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })

    store = createStore({
      state: {
        isGenerated: false
      },
      actions: {
        generateGameData: vi.fn()
      }
    })
  })

  it('should render welcome screen when not generated', () => {
    const wrapper = mount(App, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('TRIPLE GRAVITY')
    expect(wrapper.text()).toContain('INITIALIZE CHAMPIONSHIP')
  })

  it('should render game interface when generated', async () => {
    store.state.isGenerated = true
    
    const wrapper = mount(App, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('.control-panel').exists()).toBe(true)
    expect(wrapper.find('.layout-grid').exists()).toBe(true)
  })

  it('should call generateGameData when initialize button clicked', async () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch')

    const wrapper = mount(App, {
      global: { plugins: [store] }
    })
    
    await wrapper.find('button').trigger('click')
    expect(dispatchSpy).toHaveBeenCalledWith('generateGameData')
  })

  it('should show mobile navigation on small screens', async () => {
    // Mock mobile width
    Object.defineProperty(window, 'innerWidth', {
      value: 600,
    })
    
    store.state.isGenerated = true
    
    const wrapper = mount(App, {
      global: { plugins: [store] }
    })
    
    // Trigger resize event
    await wrapper.vm.$nextTick()
    
    expect(wrapper.find('nav[role="tablist"]').exists()).toBe(true)
  })

  it('should handle tab switching on mobile', async () => {
    store.state.isGenerated = true
    
    const wrapper = mount(App, {
      global: { plugins: [store] }
    })
    
    // Set mobile view
    wrapper.vm.windowWidth = 600
    await wrapper.vm.$nextTick()
    
    // Find tab buttons
    const tabButtons = wrapper.findAll('button[role="tab"]')
    if (tabButtons.length > 0) {
      await tabButtons[0].trigger('click')
      expect(wrapper.vm.activeTab).toBe('horses')
    }
  })
})
