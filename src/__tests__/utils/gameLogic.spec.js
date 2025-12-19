import { describe, it, expect } from 'vitest'
import { generateHorses, generateSchedule } from '../../utils/gameLogic'

describe('Game Logic Utils', () => {
  describe('generateHorses', () => {
    it('should generate 20 horses', () => {
      const horses = generateHorses()
      expect(horses).toHaveLength(20)
    })

    it('should have unique IDs', () => {
      const horses = generateHorses()
      const ids = horses.map(h => h.id)
      const uniqueIds = new Set(ids)
      expect(uniqueIds.size).toBe(20)
    })

    it('should have unique colors', () => {
      const horses = generateHorses()
      const colors = horses.map(h => h.color)
      const uniqueColors = new Set(colors)
      expect(uniqueColors.size).toBe(20)
    })

    it('should have valid stat ranges', () => {
      const horses = generateHorses()
      horses.forEach(horse => {
        expect(horse.stats.acceleration).toBeGreaterThanOrEqual(30)
        expect(horse.stats.acceleration).toBeLessThanOrEqual(70)
        expect(horse.stats.topSpeed).toBeGreaterThanOrEqual(30)
        expect(horse.stats.topSpeed).toBeLessThanOrEqual(70)
        expect(horse.stats.stamina).toBeGreaterThanOrEqual(30)
        expect(horse.stats.stamina).toBeLessThanOrEqual(70)
        expect(horse.stats.luck).toBeGreaterThanOrEqual(10)
        expect(horse.stats.luck).toBeLessThanOrEqual(50)
      })
    })

    it('should have initial DP and points', () => {
      const horses = generateHorses()
      horses.forEach(horse => {
        expect(horse.dp).toBe(20)
        expect(horse.points).toBe(0)
        expect(horse.position).toBe(0)
      })
    })
  })

  describe('generateSchedule', () => {
    let horses

    beforeEach(() => {
      horses = generateHorses()
    })

    it('should generate 6 rounds', () => {
      const schedule = generateSchedule(horses)
      expect(schedule).toHaveLength(6)
    })

    it('should have correct distances', () => {
      const schedule = generateSchedule(horses)
      const expectedLengths = [1200, 1400, 1600, 1800, 2000, 2200]
      
      schedule.forEach((round, index) => {
        expect(round.length).toBe(expectedLengths[index])
        expect(round.round).toBe(index + 1)
      })
    })

    it('should select 10 horses per round', () => {
      const schedule = generateSchedule(horses)
      schedule.forEach(round => {
        expect(round.horses).toHaveLength(10)
      })
    })

    it('should select valid horse IDs', () => {
      const schedule = generateSchedule(horses)
      const validIds = horses.map(h => h.id)
      
      schedule.forEach(round => {
        round.horses.forEach(horseId => {
          expect(validIds).toContain(horseId)
        })
      })
    })

    it('should have unique horses in each round', () => {
      const schedule = generateSchedule(horses)
      schedule.forEach(round => {
        const uniqueHorses = new Set(round.horses)
        expect(uniqueHorses.size).toBe(10)
      })
    })
  })
})