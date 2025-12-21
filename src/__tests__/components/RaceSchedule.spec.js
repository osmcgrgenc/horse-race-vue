import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import RaceSchedule from '../../components/RaceSchedule.vue'

describe('RaceSchedule Component', () => {
  let store

  beforeEach(() => {
    store = createStore({
      state: {
        schedule: [
          { round: 1, length: 1200, horses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
          { round: 2, length: 1400, horses: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20] },
          { round: 3, length: 1600, horses: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19] },
          { round: 4, length: 1800, horses: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20] },
          { round: 5, length: 2000, horses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
          { round: 6, length: 2200, horses: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20] }
        ],
        currentRound: -1
      }
    })
  })

  it('should render schedule panel', () => {
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    expect(wrapper.find('.schedule-panel').exists()).toBe(true)
    expect(wrapper.find('#schedule-title').text()).toContain('Race Program')
  })

  it('should display all 6 rounds', () => {
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    const roundCards = wrapper.findAll('.round-card')
    expect(roundCards).toHaveLength(6)
  })

  it('should show correct round numbers', () => {
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    const roundCards = wrapper.findAll('.round-card')
    roundCards.forEach((card, index) => {
      expect(card.text()).toContain(`R${index + 1}`)
    })
  })

  it('should display correct distances', () => {
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    const expectedDistances = [1200, 1400, 1600, 1800, 2000, 2200]
    const roundCards = wrapper.findAll('.round-card')
    
    roundCards.forEach((card, index) => {
      expect(card.text()).toContain(`${expectedDistances[index]}m`)
    })
  })

  it('should highlight current round', async () => {
    store.state.currentRound = 2
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const roundCards = wrapper.findAll('.round-card')
    const currentCard = roundCards[2]
    
    expect(currentCard.classes()).toContain('bg-accent/10')
    expect(currentCard.attributes('aria-current')).toBe('step')
  })

  it('should show progress bar for current round', async () => {
    store.state.currentRound = 1
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const roundCards = wrapper.findAll('.round-card')
    const currentCard = roundCards[1]
    const progressBar = currentCard.find('[role="progressbar"]')
    
    expect(progressBar.exists()).toBe(true)
  })

  it('should not show progress bar for non-current rounds', () => {
    store.state.currentRound = 0
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    
    const roundCards = wrapper.findAll('.round-card')
    const nonCurrentCard = roundCards[2]
    const progressBar = nonCurrentCard.find('[role="progressbar"]')
    
    expect(progressBar.exists()).toBe(false)
  })

  it('should show empty state when no schedule', () => {
    store.state.schedule = []
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('Awaiting schedule generation...')
  })

  it('should apply correct classes for past rounds', async () => {
    store.state.currentRound = 2
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const roundCards = wrapper.findAll('.round-card')
    const pastCard = roundCards[0]
    
    expect(pastCard.classes()).toContain('opacity-50')
    expect(pastCard.classes()).toContain('grayscale')
  })

  it('should apply correct classes for future rounds', async () => {
    store.state.currentRound = 1
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const roundCards = wrapper.findAll('.round-card')
    const futureCard = roundCards[3]
    
    expect(futureCard.classes()).toContain('bg-white/5')
  })

  it('should have proper accessibility attributes', () => {
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('[aria-labelledby="schedule-title"]').exists()).toBe(true)
    expect(wrapper.find('[role="list"]').exists()).toBe(true)
    
    const listItems = wrapper.findAll('[role="listitem"]')
    expect(listItems.length).toBeGreaterThan(0)
  })

  it('should update when currentRound changes', async () => {
    const wrapper = mount(RaceSchedule, {
      global: { plugins: [store] }
    })
    
    store.state.currentRound = 0
    await wrapper.vm.$nextTick()
    
    let roundCards = wrapper.findAll('.round-card')
    expect(roundCards[0].attributes('aria-current')).toBe('step')
    
    store.state.currentRound = 3
    await wrapper.vm.$nextTick()
    
    roundCards = wrapper.findAll('.round-card')
    expect(roundCards[3].attributes('aria-current')).toBe('step')
    // When aria-current is not set, it returns undefined, not null
    expect(roundCards[0].attributes('aria-current')).toBeUndefined()
  })
})

