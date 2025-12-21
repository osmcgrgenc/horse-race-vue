import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import HorseList from '../../components/HorseList.vue'

describe('HorseList Component', () => {
  let store

  beforeEach(() => {
    store = createStore({
      state: {
        horses: [
          {
            id: 1,
            name: 'Thunder (1)',
            color: '#FF5733',
            stats: { topSpeed: 60, acceleration: 70 },
            dp: 10,
            points: 25
          },
          {
            id: 2,
            name: 'Storm (2)',
            color: '#33FF57',
            stats: { topSpeed: 50, acceleration: 60 },
            dp: 15,
            points: 15
          }
        ]
      },
      mutations: {
        SELECT_HORSE(state, id) {
          state.selectedHorseId = id
        }
      }
    })
  })

  it('should render horse list', () => {
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    expect(wrapper.find('.horse-list-panel').exists()).toBe(true)
    expect(wrapper.findAll('.horse-row')).toHaveLength(2)
  })

  it('should display horses sorted by points', () => {
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    const rows = wrapper.findAll('.horse-row')
    expect(rows[0].text()).toContain('Thunder')
    expect(rows[1].text()).toContain('Storm')
  })

  it('should show leader badge for top horse', () => {
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    expect(wrapper.text()).toContain('LEADER')
  })

  it('should emit select horse on click', async () => {
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    await wrapper.find('.horse-row').trigger('click')
    expect(store.state.selectedHorseId).toBe(1)
  })

  it('should display DP available', () => {
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    expect(wrapper.text()).toContain('10 DP Available')
  })

  it('should display all 20 horses when generated', () => {
    const allHorses = Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `Horse ${i + 1}`,
      color: '#FF5733',
      stats: { topSpeed: 50, acceleration: 50 },
      dp: 10,
      points: i
    }))
    
    store.state.horses = allHorses
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.findAll('.horse-row')).toHaveLength(20)
  })

  it('should show empty state when no horses', () => {
    store.state.horses = []
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    
    // Component doesn't have explicit empty state, but should show no rows
    const rows = wrapper.findAll('.horse-row')
    expect(rows.length).toBe(0)
  })

  it('should display horse colors', () => {
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    
    const colorBars = wrapper.findAll('[style*="background-color"]')
    expect(colorBars.length).toBeGreaterThan(0)
  })

  it('should display performance indicators', () => {
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.text()).toContain('Speed Avg')
    expect(wrapper.text()).toContain('%')
  })

  it('should update when horses change', async () => {
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.findAll('.horse-row')).toHaveLength(2)
    
    store.state.horses.push({
      id: 3,
      name: 'Blaze (3)',
      color: '#3357FF',
      stats: { topSpeed: 40, acceleration: 50 },
      dp: 5,
      points: 10
    })
    
    await wrapper.vm.$nextTick()
    expect(wrapper.findAll('.horse-row')).toHaveLength(3)
  })

  it('should handle horse selection correctly', async () => {
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    })
    
    const rows = wrapper.findAll('.horse-row')
    await rows[1].trigger('click')
    expect(store.state.selectedHorseId).toBe(2)
  })
})