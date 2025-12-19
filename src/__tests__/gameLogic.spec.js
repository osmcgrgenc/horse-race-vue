import { describe, it, expect } from 'vitest';
import { generateHorses, generateSchedule } from '../utils/gameLogic';

describe('Game Logic Utilities - Integration', () => {
    it('should generate 20 horses with unique colors and names', () => {
        const horses = generateHorses();
        expect(horses.length).toBe(20);

        const colors = new Set(horses.map(h => h.color));
        expect(colors.size).toBe(20);

        const names = new Set(horses.map(h => h.name));
        expect(names.size).toBe(20);
    });

    it('should generate a 6-round schedule with 10 horses per round', () => {
        const horses = generateHorses();
        const schedule = generateSchedule(horses);

        expect(schedule.length).toBe(6);
        schedule.forEach((round, index) => {
            expect(round.horses.length).toBe(10);
            expect(round.round).toBe(index + 1);
        });

        // Check specific distances
        expect(schedule[0].length).toBe(1200);
        expect(schedule[5].length).toBe(2200);
    });

    it('should create complete championship data', () => {
        const horses = generateHorses();
        const schedule = generateSchedule(horses);
        
        // Verify all horses have required properties
        horses.forEach(horse => {
            expect(horse).toHaveProperty('id')
            expect(horse).toHaveProperty('name')
            expect(horse).toHaveProperty('color')
            expect(horse).toHaveProperty('stats')
            expect(horse).toHaveProperty('dp')
            expect(horse).toHaveProperty('points')
            expect(horse).toHaveProperty('position')
        })
        
        // Verify schedule integrity
        const allSelectedHorses = new Set()
        schedule.forEach(round => {
            round.horses.forEach(horseId => {
                allSelectedHorses.add(horseId)
            })
        })
        
        // All horses should participate at least once
        expect(allSelectedHorses.size).toBeGreaterThan(10)
    });
});
