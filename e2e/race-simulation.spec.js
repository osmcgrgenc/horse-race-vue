import { test, expect } from '@playwright/test'

test.describe('Race Simulation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
  })

  test('should show race track with lanes', async ({ page }) => {
    await expect(page.locator('.track-area')).toBeVisible()
    await expect(page.locator('.lanes')).toBeAttached()
  })

  test('should display current round information', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    await expect(page.locator('text=Current Round')).toBeVisible()
    await expect(page.locator('text=Meters')).toBeVisible()
    await expect(page.locator('text=1200 Meters')).toBeVisible()
  })

  test('should show horses in race lanes', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    const lanes = page.locator('.lane')
    await expect(lanes).toHaveCount(10) // 10 horses per race
    
    // Each lane should have a horse
    for (let i = 0; i < 10; i++) {
      const lane = lanes.nth(i)
      await expect(lane.locator('.horse-node')).toBeVisible()
    }
  })

  test('should animate horse movement during race', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    // Get initial position of first horse
    const firstHorse = page.locator('.horse-node').first()
    const initialStyle = await firstHorse.getAttribute('style')
    
    // Wait a bit for animation
    await page.waitForTimeout(1000)
    
    // Check if position changed
    const newStyle = await firstHorse.getAttribute('style')
    expect(newStyle).not.toBe(initialStyle)
  })

  test('should show live race indicator', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    await expect(page.locator('text=LIVE COVERAGE')).toBeVisible()
    await expect(page.getByRole('status', { name: 'Race is live' })).toBeVisible()
  })

  test('should complete race and show results', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    // Wait for race to complete
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    
    // Race should be finished, button should be enabled for next race
    await expect(page.locator('button:has-text("START NEXT RACE")')).toBeEnabled()
  })

  test('should show finish line', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    await expect(page.locator('.finish-line')).toBeVisible()
    await expect(page.locator('.checker')).toHaveCount(20)
  })

  test('should disable start button during race', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    await expect(page.locator('button:has-text("START NEXT RACE")')).toBeDisabled()
  })

  test('should progress through all 6 rounds', async ({ page }) => {
    const expectedDistances = [1200, 1400, 1600, 1800, 2000, 2200]
    
    for (let round = 0; round < 6; round++) {
      await page.click('button:has-text("START NEXT RACE")')
      
      // Check round distance
      await expect(page.locator(`text=${expectedDistances[round]} Meters`)).toBeVisible()
      
      // Wait for race to finish
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    }
    
    // After 6 rounds, button should be disabled
    await expect(page.locator('button:has-text("START NEXT RACE")')).toBeDisabled()
  })
})
