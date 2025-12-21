import { test, expect } from '@playwright/test'

test.describe('Horse Racing Championship', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should display welcome screen', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('TRIPLE GRAVITY')
    await expect(page.locator('button')).toContainText('INITIALIZE CHAMPIONSHIP')
  })

  test('should generate championship program', async ({ page }) => {
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
    
    await expect(page.locator('.badge')).toContainText('Ready')
    await expect(page.locator('.horse-list-panel')).toBeVisible()
    await expect(page.locator('.track-area')).toBeVisible()
  })

  test('should show 20 horses in roster', async ({ page }) => {
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
    
    const horseRows = page.locator('.horse-row')
    await expect(horseRows).toHaveCount(20)
    await expect(page.locator('text=20 Entries')).toBeVisible()
  })

  test('should start and run a race', async ({ page }) => {
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
    await page.click('button:has-text("START NEXT RACE")')
    
    // Wait for race to start
    await expect(page.locator('text=LIVE COVERAGE')).toBeVisible({ timeout: 5000 })
    // Check for "LIVE" badge or "Race Live" text
    const liveBadge = page.locator('text=/LIVE|Race Live/i')
    await expect(liveBadge.first()).toBeVisible()
    
    // Wait for race to finish
    await expect(page.locator('text=LIVE COVERAGE')).not.toBeVisible({ timeout: 20000 })
  })

  test('should complete full championship', async ({ page }) => {
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
    
    // Run all 6 races
    for (let i = 0; i < 6; i++) {
      await page.click('button:has-text("START NEXT RACE")')
      await expect(page.locator('text=Race Live')).not.toBeVisible({ timeout: 10000 })
    }
    
    // Championship should be complete
    await expect(page.locator('button:has-text("START NEXT RACE")')).toBeDisabled()
  })

  test('should show horse details popup', async ({ page }) => {
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
    
    await page.click('.horse-row:first-child')
    // Assuming popup shows horse details
    await expect(page.locator('.popup, .modal, [role="dialog"]')).toBeVisible()
  })
})

test.describe('Mobile Experience', () => {
  test.use({ viewport: { width: 375, height: 667 } })

  test('should work on mobile', async ({ page }) => {
    await page.goto('/')
    
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
    
    // Check mobile navigation
    await expect(page.locator('nav[role="tablist"]')).toBeVisible()
    await expect(page.locator('button[role="tab"]')).toHaveCount(3)
    
    // Test tab switching
    await page.click('button[role="tab"]:has-text("Horses")')
    await expect(page.locator('.horse-list-panel')).toBeVisible()
    
    await page.click('button[role="tab"]:has-text("Race Track")')
    await expect(page.locator('.track-area')).toBeVisible()
  })
})
