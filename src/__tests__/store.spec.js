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

    it('should set schedule correctly', () => {
      const schedule = [{ round: 1, length: 1200, horses: [1, 2] }]
      store.commit('SET_SCHEDULE', schedule)
      expect(store.state.schedule).toEqual(schedule)
    })

    it('should set isGenerated flag', () => {
      store.commit('SET_IS_GENERATED', true)
      expect(store.state.isGenerated).toBe(true)
      store.commit('SET_IS_GENERATED', false)
      expect(store.state.isGenerated).toBe(false)
    })

    it('should set current round', () => {
      store.commit('SET_CURRENT_ROUND', 0)
      expect(store.state.currentRound).toBe(0)
      store.commit('SET_CURRENT_ROUND', 5)
      expect(store.state.currentRound).toBe(5)
    })

    it('should set isRunning flag', () => {
      store.commit('SET_IS_RUNNING', true)
      expect(store.state.isRunning).toBe(true)
      store.commit('SET_IS_RUNNING', false)
      expect(store.state.isRunning).toBe(false)
    })

    it('should add result', () => {
      const result = { round: 1, results: [] }
      store.commit('ADD_RESULT', result)
      expect(store.state.results).toHaveLength(1)
      expect(store.state.results[0]).toEqual(result)
    })

    it('should reset results', () => {
      store.commit('ADD_RESULT', { round: 1, results: [] })
      store.commit('ADD_RESULT', { round: 2, results: [] })
      expect(store.state.results).toHaveLength(2)
      store.commit('RESET_RESULTS')
      expect(store.state.results).toEqual([])
    })

    it('should update horse position', () => {
      const horses = [{ id: 1, name: 'Test', position: 0 }]
      store.commit('SET_HORSES', horses)
      store.commit('UPDATE_HORSE_POSITION', { horseId: 1, position: 50 })
      expect(store.state.horses[0].position).toBe(50)
    })

    it('should not update position for non-existent horse', () => {
      const horses = [{ id: 1, name: 'Test', position: 0 }]
      store.commit('SET_HORSES', horses)
      store.commit('UPDATE_HORSE_POSITION', { horseId: 999, position: 50 })
      expect(store.state.horses[0].position).toBe(0)
    })

    it('should reset all horse positions', () => {
      const horses = [
        { id: 1, position: 50 },
        { id: 2, position: 75 },
        { id: 3, position: 100 }
      ]
      store.commit('SET_HORSES', horses)
      store.commit('RESET_POSITIONS')
      expect(store.state.horses[0].position).toBe(0)
      expect(store.state.horses[1].position).toBe(0)
      expect(store.state.horses[2].position).toBe(0)
    })

    it('should select horse', () => {
      store.commit('SELECT_HORSE', 1)
      expect(store.state.selectedHorseId).toBe(1)
      store.commit('SELECT_HORSE', null)
      expect(store.state.selectedHorseId).toBe(null)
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
      expect(store.state.horses[0].dp).toBe(0)
    })

    it('should not upgrade if stat is at max (100)', () => {
      const horses = [{ id: 1, stats: { speed: 100 }, dp: 10 }]
      store.commit('SET_HORSES', horses)
      store.commit('UPGRADE_STAT', { horseId: 1, statName: 'speed' })
      expect(store.state.horses[0].stats.speed).toBe(100)
      expect(store.state.horses[0].dp).toBe(10)
    })

    it('should not upgrade non-existent horse', () => {
      const horses = [{ id: 1, stats: { speed: 50 }, dp: 10 }]
      store.commit('SET_HORSES', horses)
      store.commit('UPGRADE_STAT', { horseId: 999, statName: 'speed' })
      expect(store.state.horses[0].stats.speed).toBe(50)
      expect(store.state.horses[0].dp).toBe(10)
    })

    it('should add points to horse', () => {
      const horses = [{ id: 1, points: 0 }]
      store.commit('SET_HORSES', horses)
      store.commit('ADD_POINTS', { horseId: 1, points: 15 })
      expect(store.state.horses[0].points).toBe(15)
    })

    it('should accumulate points correctly', () => {
      const horses = [{ id: 1, points: 10 }]
      store.commit('SET_HORSES', horses)
      store.commit('ADD_POINTS', { horseId: 1, points: 15 })
      expect(store.state.horses[0].points).toBe(25)
      store.commit('ADD_POINTS', { horseId: 1, points: 10 })
      expect(store.state.horses[0].points).toBe(35)
    })

    it('should not add points to non-existent horse', () => {
      const horses = [{ id: 1, points: 10 }]
      store.commit('SET_HORSES', horses)
      store.commit('ADD_POINTS', { horseId: 999, points: 15 })
      expect(store.state.horses[0].points).toBe(10)
    })
  })

  describe('Actions', () => {
    it('should generate game data', async () => {
      await store.dispatch('generateGameData')
      expect(store.state.horses).toHaveLength(20)
      expect(store.state.schedule).toHaveLength(6)
      expect(store.state.isGenerated).toBe(true)
      expect(store.state.currentRound).toBe(-1)
      expect(store.state.isRunning).toBe(false)
      expect(store.state.results).toEqual([])
    })

    it('should generate unique horses with valid properties', async () => {
      await store.dispatch('generateGameData')
      const horses = store.state.horses
      
      // Check all horses have required properties
      horses.forEach(horse => {
        expect(horse).toHaveProperty('id')
        expect(horse).toHaveProperty('name')
        expect(horse).toHaveProperty('color')
        expect(horse).toHaveProperty('stats')
        expect(horse).toHaveProperty('dp')
        expect(horse).toHaveProperty('points')
        expect(horse).toHaveProperty('position')
        
        expect(horse.stats).toHaveProperty('acceleration')
        expect(horse.stats).toHaveProperty('topSpeed')
        expect(horse.stats).toHaveProperty('stamina')
        expect(horse.stats).toHaveProperty('control')
        expect(horse.stats).toHaveProperty('spirit')
        expect(horse.stats).toHaveProperty('luck')
      })
      
      // Check unique IDs
      const ids = horses.map(h => h.id)
      expect(new Set(ids).size).toBe(20)
    })

    it('should generate schedule with correct structure', async () => {
      await store.dispatch('generateGameData')
      const schedule = store.state.schedule
      
      expect(schedule).toHaveLength(6)
      schedule.forEach((round, index) => {
        expect(round).toHaveProperty('round')
        expect(round).toHaveProperty('length')
        expect(round).toHaveProperty('horses')
        expect(round.round).toBe(index + 1)
        expect(round.horses).toHaveLength(10)
      })
    })

    it('should start next round', async () => {
      await store.dispatch('generateGameData')
      await store.dispatch('startNextRound')
      expect(store.state.currentRound).toBe(0)
      expect(store.state.isRunning).toBe(true)
    })

    it('should reset positions when starting next round', async () => {
      await store.dispatch('generateGameData')
      store.state.horses[0].position = 100
      store.state.horses[1].position = 50
      
      await store.dispatch('startNextRound')
      expect(store.state.horses[0].position).toBe(0)
      expect(store.state.horses[1].position).toBe(0)
    })

    it('should not start round beyond 5', async () => {
      await store.dispatch('generateGameData')
      store.commit('SET_CURRENT_ROUND', 5)
      
      await store.dispatch('startNextRound')
      expect(store.state.currentRound).toBe(5)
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
      expect(store.state.isRunning).toBe(false)
    })

    it('should sort results by time before awarding points', () => {
      const horses = [
        { id: 1, points: 0 },
        { id: 2, points: 0 },
        { id: 3, points: 0 }
      ]
      store.commit('SET_HORSES', horses)
      store.commit('SET_CURRENT_ROUND', 0)

      const results = [
        { horseId: 3, time: 80 },  // Fastest
        { horseId: 1, time: 100 },
        { horseId: 2, time: 120 }  // Slowest
      ]

      store.dispatch('finishRound', results)
      expect(store.state.horses[2].points).toBe(15) // Fastest gets 15
      expect(store.state.horses[0].points).toBe(10)  // Second gets 10
      expect(store.state.horses[1].points).toBe(7)   // Third gets 7
    })

    it('should award correct points for all positions', () => {
      const horses = Array.from({ length: 10 }, (_, i) => ({ id: i + 1, points: 0 }))
      store.commit('SET_HORSES', horses)
      store.commit('SET_CURRENT_ROUND', 0)

      const results = Array.from({ length: 10 }, (_, i) => ({
        horseId: i + 1,
        time: 100 + i * 10
      }))

      store.dispatch('finishRound', results)
      // Points table: [15, 10, 7, 5, 4, 1, 1, 1, 1, 1]
      expect(store.state.horses[0].points).toBe(15)
      expect(store.state.horses[1].points).toBe(10)
      expect(store.state.horses[2].points).toBe(7)
      expect(store.state.horses[3].points).toBe(5)
      expect(store.state.horses[4].points).toBe(4)
      expect(store.state.horses[5].points).toBe(1)
      expect(store.state.horses[6].points).toBe(1)
      expect(store.state.horses[7].points).toBe(1)
      expect(store.state.horses[8].points).toBe(1)
      expect(store.state.horses[9].points).toBe(1)
    })

    it('should handle finishRound with payload object', () => {
      const horses = [{ id: 1, points: 0 }]
      store.commit('SET_HORSES', horses)
      store.commit('SET_CURRENT_ROUND', 0)

      const payload = {
        results: [{ horseId: 1, time: 100 }]
      }

      store.dispatch('finishRound', payload)
      expect(store.state.horses[0].points).toBe(15)
      expect(store.state.results).toHaveLength(1)
    })

    it('should store results with correct round number', () => {
      const horses = [{ id: 1, points: 0 }]
      store.commit('SET_HORSES', horses)
      store.commit('SET_CURRENT_ROUND', 2)

      const results = [{ horseId: 1, time: 100 }]
      store.dispatch('finishRound', results)

      expect(store.state.results[0].round).toBe(3) // currentRound + 1
    })
  })

  describe('Getters', () => {
    it('should return current race horses', async () => {
      await store.dispatch('generateGameData')
      store.commit('SET_CURRENT_ROUND', 0)
      const raceHorses = store.getters.currentRaceHorses
      expect(raceHorses).toHaveLength(10)
      
      // Verify horses match schedule
      const scheduleHorseIds = store.state.schedule[0].horses
      raceHorses.forEach(horse => {
        expect(scheduleHorseIds).toContain(horse.id)
      })
    })

    it('should return empty array when no current round', () => {
      const raceHorses = store.getters.currentRaceHorses
      expect(raceHorses).toEqual([])
    })

    it('should return empty array when currentRound is -1', async () => {
      await store.dispatch('generateGameData')
      store.commit('SET_CURRENT_ROUND', -1)
      const raceHorses = store.getters.currentRaceHorses
      expect(raceHorses).toEqual([])
    })

    it('should return empty array when schedule is empty', () => {
      store.commit('SET_CURRENT_ROUND', 0)
      const raceHorses = store.getters.currentRaceHorses
      expect(raceHorses).toEqual([])
    })

    it('should return correct horses for different rounds', async () => {
      await store.dispatch('generateGameData')
      
      store.commit('SET_CURRENT_ROUND', 0)
      const round0Horses = store.getters.currentRaceHorses
      expect(round0Horses).toHaveLength(10)
      
      store.commit('SET_CURRENT_ROUND', 1)
      const round1Horses = store.getters.currentRaceHorses
      expect(round1Horses).toHaveLength(10)
      
      // Different rounds should have different horses (usually)
      const round0Ids = round0Horses.map(h => h.id).sort()
      const round1Ids = round1Horses.map(h => h.id).sort()
      // They might have some overlap, but not necessarily all the same
      expect(round0Ids).not.toEqual(round1Ids)
    })
  })
})
