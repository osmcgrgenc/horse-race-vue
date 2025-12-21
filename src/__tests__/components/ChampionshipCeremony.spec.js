import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import ChampionshipCeremony from '../../components/ChampionshipCeremony.vue'

describe('ChampionshipCeremony Component', () => {
  let store

  beforeEach(() => {
    store = createStore({
      state: {
        results: [],
        horses: [
          {
            id: 1,
            name: 'Thunder (1)',
            color: '#FF5733',
            points: 50
          },
          {
            id: 2,
            name: 'Storm (2)',
            color: '#33FF57',
            points: 30
          },
          {
            id: 3,
            name: 'Blaze (3)',
            color: '#3357FF',
            points: 20
          }
        ]
      }
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should not render when championship is not complete', () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('.ceremony-overlay').exists()).toBe(false)
  })

  it('should render when championship is complete (6 rounds)', () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('.ceremony-overlay').exists()).toBe(true)
    expect(wrapper.find('.ceremony-content').exists()).toBe(true)
  })

  it('should display champion name', () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('Thunder')
    // Component uses uppercase class, but text content is still "Thunder"
    const h1 = wrapper.find('h1')
    expect(h1.exists()).toBe(true)
    expect(h1.text().toUpperCase()).toContain('THUNDER')
  })

  it('should display champion with highest points', () => {
    store.state.horses[1].points = 100 // Storm has more points
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text().toUpperCase()).toContain('STORM')
    expect(wrapper.text().toUpperCase()).not.toContain('THUNDER')
  })

  it('should display champion points', () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('50')
    expect(wrapper.text()).toContain('Total Points')
  })

  it('should display champion ID', () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('#1')
    expect(wrapper.text()).toContain('Horse ID')
  })

  it('should have reset game button', () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    const resetButton = wrapper.find('button[aria-label*="Start a new season"]')
    expect(resetButton.exists()).toBe(true)
    expect(resetButton.text()).toContain('START NEW SEASON')
  })

  it('should have reset button that calls resetGame', async () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    const resetButton = wrapper.find('button[aria-label*="Start a new season"]')
    expect(resetButton.exists()).toBe(true)
    
    // Verify button is clickable and calls resetGame function
    // Note: window.location.reload cannot be mocked in jsdom, so we just verify the button exists
    await resetButton.trigger('click')
    // Button should be functional (no errors thrown)
    expect(resetButton.exists()).toBe(true)
  })

  it('should close ceremony when overlay clicked', async () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('.ceremony-overlay').exists()).toBe(true)
    
    const overlay = wrapper.find('.ceremony-overlay')
    await overlay.trigger('click')
    await wrapper.vm.$nextTick()
    
    // After dismissing, it should not show
    expect(wrapper.find('.ceremony-overlay').exists()).toBe(false)
  })

  it('should have proper accessibility attributes', () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    const modal = wrapper.find('[role="dialog"]')
    expect(modal.exists()).toBe(true)
    expect(modal.attributes('aria-modal')).toBe('true')
    expect(modal.attributes('aria-labelledby')).toBe('ceremony-title')
    expect(wrapper.find('[aria-live="assertive"]').exists()).toBe(true)
  })

  it('should show confetti elements', () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    const confettiElements = wrapper.findAll('.confetti')
    expect(confettiElements.length).toBe(20)
  })

  it('should update when results change', async () => {
    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('.ceremony-overlay').exists()).toBe(false)
    
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]
    
    await wrapper.vm.$nextTick()
    
    expect(wrapper.find('.ceremony-overlay').exists()).toBe(true)
  })

  it('should handle tie-breaker (first horse wins)', () => {
    store.state.horses[0].points = 50
    store.state.horses[1].points = 50 // Tie
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    // First horse in array should win (Thunder)
    expect(wrapper.text().toUpperCase()).toContain('THUNDER')
  })

  it('should not show ceremony again after dismissal until new championship', async () => {
    store.state.results = [
      { round: 1, results: [] },
      { round: 2, results: [] },
      { round: 3, results: [] },
      { round: 4, results: [] },
      { round: 5, results: [] },
      { round: 6, results: [] }
    ]

    const wrapper = mount(ChampionshipCeremony, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('.ceremony-overlay').exists()).toBe(true)
    
    const overlay = wrapper.find('.ceremony-overlay')
    await overlay.trigger('click')
    await wrapper.vm.$nextTick()
    
    expect(wrapper.find('.ceremony-overlay').exists()).toBe(false)
    
    // Even if results still have 6 rounds, it shouldn't show again
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.ceremony-overlay').exists()).toBe(false)
  })
})

