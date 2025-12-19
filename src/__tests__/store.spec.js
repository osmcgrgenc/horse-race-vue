import { describe, it, expect, beforeEach } from 'vitest'
import { createStore } from 'vuex'
import { storeOptions } from '../store/index.js'

describe('Vuex Store', () => {
  let store

  beforeEach(() => {
    store = createStore(storeOptions)
  })

  describe('Initial State', () => {
    it('should have correct initial state', () => {
      expect(store.state.horses).toEqual([])
      expect(store.state.schedule).toEqual([])
      expect(store.state.currentRound).toBe(-1)
      expect(store.state.isRunning).toBe(false)
      expect(store.state.results).toEqual([])
      expect(store.state.isGenerated).toBe(false)
      expect(store.state.selectedHorseId).toBe(null)
    })
  })

  describe('Mutations', () => {
    it('should set horses correctly', () => {
      const horses = [{ id: 1, name: 'Test Horse' }]
      store.commit('SET_HORSES', horses)
      expect(store.state.horses).toEqual(horses)
    })

    it('should update horse position', () => {
      const horses = [{ id: 1, name: 'Test', position: 0 }]
      store.commit('SET_HORSES', horses)
      store.commit('UPDATE_HORSE_POSITION', { horseId: 1, position: 50 })
      expect(store.state.horses[0].position).toBe(50)
    })

    it('should upgrade horse stats', () => {
      const horses = [{ id: 1, stats: { speed: 50 }, dp: 10 }]
      store.commit('SET_HORSES', horses)
      store.commit('UPGRADE_STAT', { horseId: 1, statName: 'speed' })
      expect(store.state.horses[0].stats.speed).toBe(51)
      expect(store.state.horses[0].dp).toBe(9)
    })

    it('should not upgrade if no DP available', () => {
      const horses = [{ id: 1, stats: { speed: 50 }, dp: 0 }]
      store.commit('SET_HORSES', horses)
      store.commit('UPGRADE_STAT', { horseId: 1, statName: 'speed' })
      expect(store.state.horses[0].stats.speed).toBe(50)
    })

    it('should add points to horse', () => {
      const horses = [{ id: 1, points: 0 }]
      store.commit('SET_HORSES', horses)
      store.commit('ADD_POINTS', { horseId: 1, points: 15 })
      expect(store.state.horses[0].points).toBe(15)
    })
  })

  describe('Actions', () => {
    it('should generate game data', async () => {
      await store.dispatch('generateGameData')
      expect(store.state.horses).toHaveLength(20)
      expect(store.state.schedule).toHaveLength(6)
      expect(store.state.isGenerated).toBe(true)
      expect(store.state.currentRound).toBe(-1)
    })

    it('should start next round', async () => {
      await store.dispatch('generateGameData')
      await store.dispatch('startNextRound')
      expect(store.state.currentRound).toBe(0)
      expect(store.state.isRunning).toBe(true)
    })

    it('should finish round and award points', () => {
      const horses = [
        { id: 1, points: 0 },
        { id: 2, points: 0 }
      ]
      store.commit('SET_HORSES', horses)
      store.commit('SET_CURRENT_ROUND', 0)

      const results = [
        { horseId: 1, time: 100 },
        { horseId: 2, time: 120 }
      ]

      store.dispatch('finishRound', results)
      expect(store.state.horses[0].points).toBe(15) // Winner gets 15 points
      expect(store.state.horses[1].points).toBe(10) // Second gets 10 points
      expect(store.state.results).toHaveLength(1)
    })
  })

  describe('Getters', () => {
    it('should return current race horses', async () => {
      await store.dispatch('generateGameData')
      store.commit('SET_CURRENT_ROUND', 0)
      const raceHorses = store.getters.currentRaceHorses
      expect(raceHorses).toHaveLength(10)
    })

    it('should return empty array when no current round', () => {
      const raceHorses = store.getters.currentRaceHorses
      expect(raceHorses).toEqual([])
    })
  })
})
