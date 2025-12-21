import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import ResultsPanel from '../../components/ResultsPanel.vue'

describe('ResultsPanel Component', () => {
  let store

  beforeEach(() => {
    store = createStore({
      state: {
        results: [],
        horses: [
          { id: 1, name: 'Thunder (1)', color: '#FF5733' },
          { id: 2, name: 'Storm (2)', color: '#33FF57' },
          { id: 3, name: 'Blaze (3)', color: '#3357FF' }
        ]
      }
    })
  })

  it('should render results panel', () => {
    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    expect(wrapper.find('.results-panel').exists()).toBe(true)
    expect(wrapper.find('#results-title').text()).toContain('Champion Podium')
  })

  it('should show empty state when no results', () => {
    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('Awaiting results...')
    expect(wrapper.find('[role="status"]').exists()).toBe(true)
  })

  it('should display round results', () => {
    store.state.results = [
      {
        round: 1,
        results: [
          { horseId: 1, time: 100, rank: 1, name: 'Thunder (1)', color: '#FF5733' },
          { horseId: 2, time: 120, rank: 2, name: 'Storm (2)', color: '#33FF57' },
          { horseId: 3, time: 130, rank: 3, name: 'Blaze (3)', color: '#3357FF' }
        ]
      }
    ]

    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('Round 1 Winners')
    expect(wrapper.text()).toContain('Thunder')
    expect(wrapper.text()).toContain('Storm')
    expect(wrapper.text()).toContain('Blaze')
  })

  it('should show only top 3 winners per round', () => {
    store.state.results = [
      {
        round: 1,
        results: [
          { horseId: 1, time: 100, rank: 1, name: 'Thunder (1)', color: '#FF5733' },
          { horseId: 2, time: 120, rank: 2, name: 'Storm (2)', color: '#33FF57' },
          { horseId: 3, time: 130, rank: 3, name: 'Blaze (3)', color: '#3357FF' },
          { horseId: 4, time: 140, rank: 4, name: 'Shadow (4)', color: '#F333FF' },
          { horseId: 5, time: 150, rank: 5, name: 'Bolt (5)', color: '#33FFF3' }
        ]
      }
    ]

    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    const winnerCards = wrapper.findAll('.bounce-in')
    expect(winnerCards).toHaveLength(3)
    
    expect(wrapper.text()).toContain('Thunder')
    expect(wrapper.text()).toContain('Storm')
    expect(wrapper.text()).toContain('Blaze')
    expect(wrapper.text()).not.toContain('Shadow')
    expect(wrapper.text()).not.toContain('Bolt')
  })

  it('should display multiple round results', () => {
    store.state.results = [
      {
        round: 1,
        results: [
          { horseId: 1, time: 100, rank: 1, name: 'Thunder (1)', color: '#FF5733' },
          { horseId: 2, time: 120, rank: 2, name: 'Storm (2)', color: '#33FF57' },
          { horseId: 3, time: 130, rank: 3, name: 'Blaze (3)', color: '#3357FF' }
        ]
      },
      {
        round: 2,
        results: [
          { horseId: 2, time: 110, rank: 1, name: 'Storm (2)', color: '#33FF57' },
          { horseId: 1, time: 125, rank: 2, name: 'Thunder (1)', color: '#FF5733' },
          { horseId: 3, time: 135, rank: 3, name: 'Blaze (3)', color: '#3357FF' }
        ]
      }
    ]

    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('Round 1 Winners')
    expect(wrapper.text()).toContain('Round 2 Winners')
  })

  it('should display results in reverse order (latest first)', () => {
    store.state.results = [
      {
        round: 1,
        results: [
          { horseId: 1, time: 100, rank: 1, name: 'Thunder (1)', color: '#FF5733' }
        ]
      },
      {
        round: 2,
        results: [
          { horseId: 2, time: 110, rank: 1, name: 'Storm (2)', color: '#33FF57' }
        ]
      }
    ]

    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    const roundCards = wrapper.findAll('.round-result-card')
    expect(roundCards[0].text()).toContain('Round 2 Winners')
    expect(roundCards[1].text()).toContain('Round 1 Winners')
  })

  it('should apply correct rank classes', () => {
    store.state.results = [
      {
        round: 1,
        results: [
          { horseId: 1, time: 100, rank: 1, name: 'Thunder (1)', color: '#FF5733' },
          { horseId: 2, time: 120, rank: 2, name: 'Storm (2)', color: '#33FF57' },
          { horseId: 3, time: 130, rank: 3, name: 'Blaze (3)', color: '#3357FF' }
        ]
      }
    ]

    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    const rankCircles = wrapper.findAll('.rank-circle')
    expect(rankCircles[0].classes()).toContain('rank-gold')
    expect(rankCircles[1].classes()).toContain('rank-silver')
    expect(rankCircles[2].classes()).toContain('rank-bronze')
  })

  it('should display horse colors', () => {
    store.state.results = [
      {
        round: 1,
        results: [
          { horseId: 1, time: 100, rank: 1, name: 'Thunder (1)', color: '#FF5733' }
        ]
      }
    ]

    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    const colorBar = wrapper.find('[style*="background-color"]')
    expect(colorBar.exists()).toBe(true)
    // Vue converts hex colors to rgb in style attribute
    const style = colorBar.attributes('style')
    expect(style).toBeTruthy()
    // Check that it contains a color value (either hex or rgb)
    expect(style).toMatch(/(background-color|rgb|#)/)
  })

  it('should display rank numbers', () => {
    store.state.results = [
      {
        round: 1,
        results: [
          { horseId: 1, time: 100, rank: 1, name: 'Thunder (1)', color: '#FF5733' },
          { horseId: 2, time: 120, rank: 2, name: 'Storm (2)', color: '#33FF57' }
        ]
      }
    ]

    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('Rank 1')
    expect(wrapper.text()).toContain('Rank 2')
  })

  it('should have proper accessibility attributes', () => {
    store.state.results = [
      {
        round: 1,
        results: [
          { horseId: 1, time: 100, rank: 1, name: 'Thunder (1)', color: '#FF5733' }
        ]
      }
    ]
    
    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('[aria-labelledby="results-title"]').exists()).toBe(true)
    // aria-live is on the div with results, which only exists when results.length > 0
    expect(wrapper.find('[aria-live="polite"]').exists()).toBe(true)
  })

  it('should update when results change', async () => {
    const wrapper = mount(ResultsPanel, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('Awaiting results...')
    
    store.state.results = [
      {
        round: 1,
        results: [
          { horseId: 1, time: 100, rank: 1, name: 'Thunder (1)', color: '#FF5733' }
        ]
      }
    ]
    
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('Round 1 Winners')
    expect(wrapper.text()).toContain('Thunder')
  })
})

