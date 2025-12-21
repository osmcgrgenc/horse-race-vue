import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import HorseDetailPopup from '../../components/HorseDetailPopup.vue'

describe('HorseDetailPopup Component', () => {
  let store

  beforeEach(() => {
    store = createStore({
      state: {
        selectedHorseId: null,
        horses: [
          {
            id: 1,
            name: 'Thunder (1)',
            color: '#FF5733',
            stats: {
              acceleration: 60,
              topSpeed: 70,
              stamina: 65,
              control: 55,
              spirit: 60,
              luck: 40
            },
            dp: 10,
            points: 25
          }
        ]
      },
      mutations: {
        SELECT_HORSE: vi.fn((state, id) => {
          state.selectedHorseId = id
        })
      }
    })
  })

  it('should not render when no horse selected', () => {
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('.modal-overlay').exists()).toBe(false)
  })

  it('should render when horse is selected', async () => {
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    expect(wrapper.find('.modal-overlay').exists()).toBe(true)
    expect(wrapper.find('.modal-content').exists()).toBe(true)
  })

  it('should display horse name', async () => {
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('Thunder')
    expect(wrapper.find('#modal-title').text()).toContain('Thunder')
  })

  it('should display horse ID', async () => {
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('#1')
  })

  it('should display available DP', async () => {
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('Available DP')
    expect(wrapper.text()).toContain('10')
  })

  it('should display all horse stats', async () => {
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('acceleration')
    expect(wrapper.text()).toContain('topSpeed')
    expect(wrapper.text()).toContain('stamina')
    expect(wrapper.text()).toContain('control')
    expect(wrapper.text()).toContain('spirit')
    expect(wrapper.text()).toContain('luck')
  })

  it('should display stat values as percentages', async () => {
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('60%')
    expect(wrapper.text()).toContain('70%')
    expect(wrapper.text()).toContain('65%')
  })

  it('should show progress bars for each stat', async () => {
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const progressBars = wrapper.findAll('[role="progressbar"]')
    expect(progressBars.length).toBe(6) // 6 stats
  })

  it('should have upgrade buttons for each stat', async () => {
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const upgradeButtons = wrapper.findAll('button[aria-label*="Upgrade"]')
    expect(upgradeButtons.length).toBe(6)
  })

  it('should disable upgrade button when DP is 0', async () => {
    store.state.horses[0].dp = 0
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const upgradeButtons = wrapper.findAll('button[aria-label*="Upgrade"]')
    upgradeButtons.forEach(button => {
      expect(button.attributes('disabled')).toBeDefined()
    })
  })

  it('should disable upgrade button when stat is at max (100)', async () => {
    store.state.horses[0].stats.acceleration = 100
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const accelerationButton = wrapper.findAll('button[aria-label*="Upgrade"]')[0]
    expect(accelerationButton.attributes('disabled')).toBeDefined()
  })

  it('should call UPGRADE_STAT mutation when upgrade button clicked', async () => {
    const commitSpy = vi.spyOn(store, 'commit')
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const upgradeButtons = wrapper.findAll('button[aria-label*="Upgrade"]')
    await upgradeButtons[0].trigger('click')
    
    expect(commitSpy).toHaveBeenCalledWith('UPGRADE_STAT', {
      horseId: 1,
      statName: 'acceleration'
    })
  })

  it('should close popup when close button clicked', async () => {
    const commitSpy = vi.spyOn(store, 'commit')
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const closeButton = wrapper.find('button[aria-label="Close stables profile"]')
    await closeButton.trigger('click')
    
    expect(commitSpy).toHaveBeenCalledWith('SELECT_HORSE', null)
  })

  it('should close popup when overlay clicked', async () => {
    const commitSpy = vi.spyOn(store, 'commit')
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const overlay = wrapper.find('.modal-overlay')
    await overlay.trigger('click')
    
    expect(commitSpy).toHaveBeenCalledWith('SELECT_HORSE', null)
  })

  it('should not close popup when modal content clicked', async () => {
    const commitSpy = vi.spyOn(store, 'commit')
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const modalContent = wrapper.find('.modal-content')
    await modalContent.trigger('click')
    
    expect(commitSpy).not.toHaveBeenCalled()
  })

  it('should have proper accessibility attributes', async () => {
    store.state.selectedHorseId = 1
    
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    
    const modal = wrapper.find('[role="dialog"]')
    expect(modal.exists()).toBe(true)
    expect(modal.attributes('aria-modal')).toBe('true')
    expect(modal.attributes('aria-labelledby')).toBe('modal-title')
    
    const progressBars = wrapper.findAll('[role="progressbar"]')
    progressBars.forEach(bar => {
      expect(bar.attributes('aria-valuemin')).toBe('0')
      expect(bar.attributes('aria-valuemax')).toBe('100')
    })
  })

  it('should update when selectedHorseId changes', async () => {
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    expect(wrapper.find('.modal-overlay').exists()).toBe(false)
    
    store.state.selectedHorseId = 1
    await wrapper.vm.$nextTick()
    
    expect(wrapper.find('.modal-overlay').exists()).toBe(true)
    expect(wrapper.text()).toContain('Thunder')
    
    store.state.selectedHorseId = null
    await wrapper.vm.$nextTick()
    
    expect(wrapper.find('.modal-overlay').exists()).toBe(false)
  })

  it('should display correct stat values when horse changes', async () => {
    store.state.horses.push({
      id: 2,
      name: 'Storm (2)',
      color: '#33FF57',
      stats: {
        acceleration: 80,
        topSpeed: 90,
        stamina: 75,
        control: 70,
        spirit: 65,
        luck: 50
      },
      dp: 5,
      points: 15
    })
    
    store.state.selectedHorseId = 1
    const wrapper = mount(HorseDetailPopup, {
      global: { plugins: [store] }
    })
    
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('60%')
    
    store.state.selectedHorseId = 2
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('80%')
    expect(wrapper.text()).toContain('Storm')
  })
})

