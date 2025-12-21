import { test, expect } from '@playwright/test'

test.describe('Race Schedule Display', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
  })

  test('should display all 6 rounds in schedule', async ({ page }) => {
    const roundCards = page.locator('.round-card')
    await expect(roundCards).toHaveCount(6)
  })

  test('should show correct round numbers', async ({ page }) => {
    const roundCards = page.locator('.round-card')
    
    for (let i = 0; i < 6; i++) {
      const card = roundCards.nth(i)
      await expect(card.locator(`text=R${i + 1}`)).toBeVisible()
    }
  })

  test('should display correct distances for each round', async ({ page }) => {
    const expectedDistances = [1200, 1400, 1600, 1800, 2000, 2200]
    const roundCards = page.locator('.round-card')
    
    for (let i = 0; i < 6; i++) {
      const card = roundCards.nth(i)
      await expect(card.locator(`text=${expectedDistances[i]}m`)).toBeVisible()
    }
  })

  test('should highlight current round', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    // Wait for race to start and state to update
    await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
    await page.waitForTimeout(1000)
    
    // First round should be highlighted - check aria-current or classes
    const firstRound = page.locator('.round-card').first()
    // Check if aria-current exists or if it has highlight classes
    const ariaCurrent = await firstRound.getAttribute('aria-current')
    const classes = await firstRound.getAttribute('class')
    
    expect(ariaCurrent === 'step' || classes?.includes('bg-accent')).toBeTruthy()
  })

  test('should show progress bar for current round', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    // Wait for race to start and state to update
    await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
    await page.waitForTimeout(1000)
    
    const currentRound = page.locator('.round-card').first()
    // Progress bar should be visible when race is running
    const progressBar = currentRound.locator('[role="progressbar"]')
    await expect(progressBar).toBeVisible({ timeout: 3000 })
  })

  test('should update current round highlight when race starts', async ({ page }) => {
    // Start first race
    await page.click('button:has-text("START NEXT RACE")')
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    await page.waitForTimeout(1000)
    
    // Start second race
    await page.click('button:has-text("START NEXT RACE")')
    await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
    await page.waitForTimeout(1000)
    
    // Second round should be highlighted
    const secondRound = page.locator('.round-card').nth(1)
    const ariaCurrent = await secondRound.getAttribute('aria-current')
    const classes = await secondRound.getAttribute('class')
    
    expect(ariaCurrent === 'step' || classes?.includes('bg-accent')).toBeTruthy()
  })

  test('should show past rounds with reduced opacity', async ({ page }) => {
    // Complete first race
    await page.click('button:has-text("START NEXT RACE")')
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    
    // Start second race
    await page.click('button:has-text("START NEXT RACE")')
    
    // First round should be past (grayed out)
    const firstRound = page.locator('.round-card').first()
    const classes = await firstRound.getAttribute('class')
    expect(classes).toContain('opacity-50')
  })

  test('should show future rounds with default styling', async ({ page }) => {
    const futureRounds = page.locator('.round-card').nth(3)
    const classes = await futureRounds.getAttribute('class')
    expect(classes).toContain('bg-white/5')
  })

  test('should have proper accessibility attributes', async ({ page }) => {
    await expect(page.locator('[aria-labelledby="schedule-title"]')).toBeVisible()
    await expect(page.locator('[role="list"]')).toBeVisible()
    
    const listItems = page.locator('[role="listitem"]')
    await expect(listItems).toHaveCount(6)
  })
})

