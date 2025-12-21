import { test, expect } from '@playwright/test'

test.describe('Championship Completion', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
  })

  test('should show championship ceremony after 6 rounds', async ({ page }) => {
    // Complete all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      // Wait for race to start
      await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
      // Wait for race to finish
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
      // Wait a bit between races for state to update
      await page.waitForTimeout(2000)
    }
    
    // Wait for ceremony to appear - check Vue store state
    await page.waitForFunction(() => {
      // Check if ceremony is visible
      const ceremony = document.querySelector('.ceremony-overlay')
      if (ceremony && ceremony.offsetParent !== null) {
        return true
      }
      // Or check if we have 6 round results
      const results = document.querySelectorAll('.round-result-card').length
      return results >= 6
    }, { timeout: 15000 })
    
    // Championship ceremony should appear
    await expect(page.locator('.ceremony-overlay')).toBeVisible({ timeout: 10000 })
    await expect(page.locator('text=Grand Championship')).toBeVisible({ timeout: 5000 })
  })

  test('should display champion name in ceremony', async ({ page }) => {
    // Complete all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
      await page.waitForTimeout(2000)
    }
    
    // Wait for ceremony to appear
    await page.waitForFunction(() => {
      const ceremony = document.querySelector('.ceremony-overlay')
      return ceremony && ceremony.offsetParent !== null
    }, { timeout: 15000 })
    
    await expect(page.locator('text=OFFICIAL WINNER')).toBeVisible()
    // Should show a horse name
    const ceremonyText = await page.locator('.ceremony-content').textContent()
    expect(ceremonyText).toMatch(/[A-Z][a-z]+/) // At least one horse name
  })

  test('should display champion points', async ({ page }) => {
    // Complete all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
      await page.waitForTimeout(2000)
    }
    
    // Wait for ceremony
    await page.waitForFunction(() => {
      const ceremony = document.querySelector('.ceremony-overlay')
      return ceremony && ceremony.offsetParent !== null
    }, { timeout: 15000 })
    
    await expect(page.locator('text=Total Points')).toBeVisible()
    // Should show points number
    const pointsText = await page.locator('text=Total Points').locator('..').textContent()
    expect(pointsText).toMatch(/\d+/)
  })

  test('should display champion ID', async ({ page }) => {
    // Complete all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
      await page.waitForTimeout(2000)
    }
    
    // Wait for ceremony
    await page.waitForFunction(() => {
      const ceremony = document.querySelector('.ceremony-overlay')
      return ceremony && ceremony.offsetParent !== null
    }, { timeout: 15000 })
    
    await expect(page.locator('text=Horse ID')).toBeVisible()
    // Check for # symbol (might be in same element as ID number)
    const ceremonyText = await page.locator('.ceremony-content').textContent()
    expect(ceremonyText).toMatch(/#\d+/)
  })

  test('should have reset game button', async ({ page }) => {
    // Complete all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
      await page.waitForTimeout(2000)
    }
    
    // Wait for ceremony
    await page.waitForFunction(() => {
      const ceremony = document.querySelector('.ceremony-overlay')
      return ceremony && ceremony.offsetParent !== null
    }, { timeout: 15000 })
    
    await expect(page.locator('button:has-text("START NEW SEASON")')).toBeVisible()
  })

  test('should close ceremony when overlay clicked', async ({ page }) => {
    // Complete all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
      await page.waitForTimeout(2000)
    }
    
    // Wait for ceremony
    await page.waitForFunction(() => {
      const ceremony = document.querySelector('.ceremony-overlay')
      return ceremony && ceremony.offsetParent !== null
    }, { timeout: 15000 })
    
    // Click overlay (but not on the content) - click at edge
    const overlay = page.locator('.ceremony-overlay')
    await overlay.click({ position: { x: 10, y: 10 } })
    
    // Ceremony should close
    await expect(page.locator('.ceremony-overlay')).not.toBeVisible({ timeout: 3000 })
  })

  test('should disable start button after 6 rounds', async ({ page }) => {
    // Complete all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
      await page.waitForTimeout(2000)
    }
    
    // Wait a bit for state to update
    await page.waitForTimeout(3000)
    
    // Start button should be disabled (currentRound should be 5, so >= 5 check disables it)
    const startButton = page.locator('button:has-text("START NEXT RACE")')
    // Check if button is disabled
    const isDisabled = await startButton.isDisabled()
    expect(isDisabled).toBe(true)
  })

  test('should show confetti animation', async ({ page }) => {
    // Complete all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
      await page.waitForTimeout(2000)
    }
    
    // Wait for ceremony
    await page.waitForFunction(() => {
      const ceremony = document.querySelector('.ceremony-overlay')
      return ceremony && ceremony.offsetParent !== null
    }, { timeout: 15000 })
    
    // Check for confetti elements
    const confetti = page.locator('.confetti')
    const count = await confetti.count()
    expect(count).toBeGreaterThan(0)
  })

  test('should have proper accessibility attributes', async ({ page }) => {
    // Complete all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
      await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
      await page.waitForTimeout(2000)
    }
    
    // Wait for ceremony
    await page.waitForFunction(() => {
      const ceremony = document.querySelector('.ceremony-overlay')
      return ceremony && ceremony.offsetParent !== null
    }, { timeout: 15000 })
    
    await expect(page.locator('[role="dialog"]')).toBeVisible()
    await expect(page.locator('[aria-modal="true"]')).toBeVisible()
    await expect(page.locator('[aria-labelledby="ceremony-title"]')).toBeVisible()
  })
})

