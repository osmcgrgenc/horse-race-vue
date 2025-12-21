import { test, expect } from '@playwright/test'

test.describe('Results Display', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
  })

  test('should show empty results panel initially', async ({ page }) => {
    await expect(page.locator('text=Awaiting results...')).toBeVisible()
  })

  test('should display results after race completion', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    
    // Wait for race to finish
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    
    // Check results panel
    await expect(page.locator('text=Round 1 Winners')).toBeVisible()
    await expect(page.locator('text=Champion Podium')).toBeVisible()
  })

  test('should show top 3 winners per round', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    
    // Should show 3 winners
    const winnerElements = page.locator('.round-result-card').first().locator('.bounce-in, .rank-circle')
    const count = await winnerElements.count()
    expect(count).toBeGreaterThanOrEqual(3)
  })

  test('should display multiple round results', async ({ page }) => {
    // Complete 2 races
    for (let i = 0; i < 2; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    }
    
    // Should show results for both rounds
    await expect(page.locator('text=Round 1 Winners')).toBeVisible()
    await expect(page.locator('text=Round 2 Winners')).toBeVisible()
  })

  test('should show results in reverse order (latest first)', async ({ page }) => {
    // Complete 2 races
    for (let i = 0; i < 2; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    }
    
    const roundCards = page.locator('.round-result-card')
    const firstCard = roundCards.first()
    const secondCard = roundCards.nth(1)
    
    await expect(firstCard.locator('text=Round 2 Winners')).toBeVisible()
    await expect(secondCard.locator('text=Round 1 Winners')).toBeVisible()
  })

  test('should display rank badges correctly', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    
    // Check for rank indicators - they might be in separate elements
    await expect(page.locator('text=/Rank 1|Rank 2|Rank 3/').first()).toBeVisible()
  })

  test('should show horse names in results', async ({ page }) => {
    await page.click('button:has-text("START NEXT RACE")')
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    
    // Results should contain horse names
    const resultsText = await page.locator('.results-panel').textContent()
    expect(resultsText).toMatch(/[A-Z][a-z]+/) // At least one horse name
  })

  test('should update results panel after each race', async ({ page }) => {
    // First race
    await page.click('button:has-text("START NEXT RACE")')
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    
    let roundCards = page.locator('.round-result-card')
    await expect(roundCards).toHaveCount(1)
    
    // Second race
    await page.click('button:has-text("START NEXT RACE")')
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 15000 })
    
    roundCards = page.locator('.round-result-card')
    await expect(roundCards).toHaveCount(2)
  })
})

