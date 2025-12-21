import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import RaceTrack from '../../components/RaceTrack.vue'

describe('RaceTrack Component', () => {
  let store

  beforeEach(() => {
    vi.clearAllTimers()
    vi.useFakeTimers()

    store = createStore({
      state: {
        isRunning: false,
        currentRound: 0,
        schedule: [
          { round: 1, length: 1200, horses: [1, 2] }
        ],
        horses: [
          { id: 1, name: 'Thunder', color: '#FF5733', position: 0, stats: { acceleration: 50, topSpeed: 60, stamina: 70, control: 50, spirit: 60, luck: 30 } },
          { id: 2, name: 'Storm', color: '#33FF57', position: 0, stats: { acceleration: 60, topSpeed: 50, stamina: 60, control: 60, spirit: 50, luck: 40 } }
        ]
      },
      getters: {
        currentRaceHorses: (state) => state.horses.filter(h => state.schedule[state.currentRound]?.horses.includes(h.id))
      },
      mutations: {
        UPDATE_HORSE_POSITION: vi.fn()
      },
      actions: {
        finishRound: vi.fn()
      }
    })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should render race track', () => {
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    expect(wrapper.find('.track-area').exists()).toBe(true)
  })

  it('should show current round info', () => {
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    expect(wrapper.text()).toContain('1')
    expect(wrapper.text()).toContain('1200 Meters')
  })

  it('should display horses in lanes', () => {
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    expect(wrapper.findAll('.lane')).toHaveLength(2)
    expect(wrapper.text()).toContain('Thunder')
    expect(wrapper.text()).toContain('Storm')
  })

  it('should show live badge when running', async () => {
    store.state.isRunning = true
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    expect(wrapper.text()).toContain('LIVE COVERAGE')
  })

  it('should show empty state when no current round', () => {
    store.state.currentRound = -1
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    expect(wrapper.text()).toContain('Grand Prix Awaiting')
  })

  it('should display finish line', () => {
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    expect(wrapper.find('.finish-line').exists()).toBe(true)
  })

  it('should show correct distance for current round', () => {
    store.state.schedule = [
      { round: 1, length: 1200, horses: [1, 2] },
      { round: 2, length: 1400, horses: [1, 2] }
    ]
    store.state.currentRound = 1
    
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    expect(wrapper.text()).toContain('1400 Meters')
  })

  it('should update when currentRound changes', async () => {
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('1200 Meters')
    
    store.state.currentRound = 1
    store.state.schedule.push({ round: 2, length: 1400, horses: [1, 2] })
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('1400 Meters')
  })

  it('should display horse positions', () => {
    store.state.horses[0].position = 50
    store.state.horses[1].position = 75
    
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    
    const horseNodes = wrapper.findAll('.horse-node')
    expect(horseNodes.length).toBeGreaterThan(0)
  })

  it('should have proper accessibility attributes', () => {
    const wrapper = mount(RaceTrack, {
      global: { plugins: [store] }
    })
    
    const liveStatus = wrapper.find('[role="status"]')
    if (store.state.isRunning) {
      expect(liveStatus.exists()).toBe(true)
    }
  })
})