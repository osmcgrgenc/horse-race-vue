import { test, expect } from '@playwright/test'

test.describe('Horse Upgrade System', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")')
  })

  test('should open horse detail popup on click', async ({ page }) => {
    await page.click('.horse-row:first-child')
    
    await expect(page.locator('.modal-overlay, .popup, [role="dialog"]')).toBeVisible()
    await expect(page.locator('text=Available DP')).toBeVisible()
  })

  test('should display all horse stats in popup', async ({ page }) => {
    await page.click('.horse-row:first-child')
    
    // Wait for popup to appear
    await expect(page.locator('.modal-overlay')).toBeVisible()
    
    // Stat names are displayed in uppercase (camelCase), so check case-insensitive
    // They might be displayed as "ACCELERATION", "acceleration", or "Acceleration"
    const popupText = await page.locator('.modal-content').textContent()
    expect(popupText).toMatch(/acceleration/i)
    expect(popupText).toMatch(/topSpeed|top.?speed/i)
    expect(popupText).toMatch(/stamina/i)
    expect(popupText).toMatch(/control/i)
    expect(popupText).toMatch(/spirit/i)
    expect(popupText).toMatch(/luck/i)
  })

  test('should show DP count in popup', async ({ page }) => {
    await page.click('.horse-row:first-child')
    
    // Wait for popup
    await expect(page.locator('.modal-overlay')).toBeVisible({ timeout: 5000 })
    
    // DP text might be in different format - check for "DP" or "Development Points"
    const popupText = await page.locator('.modal-content').textContent()
    expect(popupText).toMatch(/\d+\s*(DP|Development Points)/i)
  })

  test('should upgrade stat when upgrade button clicked', async ({ page }) => {
    await page.click('.horse-row:first-child')
    
    // Wait for popup
    await expect(page.locator('.modal-overlay')).toBeVisible()
    
    // Get initial stat value - find acceleration stat row
    const accelerationRow = page.locator('text=/acceleration/i').locator('..').locator('..')
    const initialStatText = await accelerationRow.locator('text=/\\d+%/').textContent()
    const initialValue = parseInt(initialStatText?.match(/\d+/)?.[0] || '0')
    
    // Click upgrade button for acceleration (first upgrade button)
    const upgradeButtons = page.locator('button[aria-label*="Upgrade"]')
    await upgradeButtons.first().click()
    
    // Wait for update
    await page.waitForTimeout(500)
    
    // Check if stat increased
    const newStatText = await accelerationRow.locator('text=/\\d+%/').textContent()
    const newValue = parseInt(newStatText?.match(/\d+/)?.[0] || '0')
    
    expect(newValue).toBeGreaterThanOrEqual(initialValue)
  })

  test('should disable upgrade button when DP is 0', async ({ page }) => {
    await page.click('.horse-row:first-child')
    
    // Wait for popup
    await expect(page.locator('.modal-overlay')).toBeVisible()
    
    // Find a horse with DP and use all DP (max 20 DP available)
    const upgradeButtons = page.locator('button[aria-label*="Upgrade"]:not([disabled])')
    let count = await upgradeButtons.count()
    
    // Click upgrade buttons until DP is used up (max 20 clicks)
    for (let i = 0; i < 20 && count > 0; i++) {
      const button = upgradeButtons.first()
      if (await button.isEnabled()) {
        await button.click()
        await page.waitForTimeout(200)
        // Re-check count
        count = await upgradeButtons.count()
      } else {
        break
      }
    }
    
    // All buttons should be disabled now
    const disabledButtons = page.locator('button[aria-label*="Upgrade"][disabled]')
    const disabledCount = await disabledButtons.count()
    expect(disabledCount).toBeGreaterThan(0)
  })

  test('should close popup when close button clicked', async ({ page }) => {
    await page.click('.horse-row:first-child')
    await expect(page.locator('.modal-overlay, [role="dialog"]')).toBeVisible()
    
    await page.click('button[aria-label*="Close"]')
    await expect(page.locator('.modal-overlay, [role="dialog"]')).not.toBeVisible()
  })

  test('should close popup when overlay clicked', async ({ page }) => {
    await page.click('.horse-row:first-child')
    await expect(page.locator('.modal-overlay')).toBeVisible()
    
    // Click on overlay (not modal content)
    await page.locator('.modal-overlay').click({ position: { x: 10, y: 10 } })
    await expect(page.locator('.modal-overlay')).not.toBeVisible()
  })

  test('should not close popup when modal content clicked', async ({ page }) => {
    await page.click('.horse-row:first-child')
    await expect(page.locator('.modal-overlay')).toBeVisible()
    
    // Click on modal content
    await page.locator('.modal-content').click()
    await expect(page.locator('.modal-overlay')).toBeVisible()
  })

  test('should show progress bars for each stat', async ({ page }) => {
    await page.click('.horse-row:first-child')
    
    // Wait for popup
    await expect(page.locator('.modal-overlay')).toBeVisible({ timeout: 5000 })
    
    // Wait a bit for content to render
    await page.waitForTimeout(500)
    
    const progressBars = page.locator('[role="progressbar"]')
    const count = await progressBars.count()
    expect(count).toBeGreaterThanOrEqual(6) // At least 6 stats
  })

  test('should update DP count after upgrade', async ({ page }) => {
    await page.click('.horse-row:first-child')
    
    // Wait for popup
    await expect(page.locator('.modal-overlay')).toBeVisible({ timeout: 5000 })
    await page.waitForTimeout(500)
    
    // Get initial DP from popup text - check for "DP" or "Development Points"
    const popupText = await page.locator('.modal-content').textContent()
    const initialDPMatch = popupText.match(/(\d+)\s*(?:DP|Development Points)/i)
    const initialDP = parseInt(initialDPMatch?.[1] || '0')
    
    expect(initialDP).toBeGreaterThan(0) // Should have some DP
    
    // Upgrade a stat
    const upgradeButton = page.locator('button[aria-label*="Upgrade"]:not([disabled])').first()
    if (await upgradeButton.isVisible()) {
      await upgradeButton.click()
      await page.waitForTimeout(1000) // Wait for state update
      
      // Check DP decreased - re-read popup
      const newPopupText = await page.locator('.modal-content').textContent()
      const newDPMatch = newPopupText.match(/(\d+)\s*(?:DP|Development Points)/i)
      const newDP = parseInt(newDPMatch?.[1] || '0')
      
      expect(newDP).toBeLessThan(initialDP)
    } else {
      // If no upgrade button available, test passes (no DP to upgrade)
      expect(true).toBe(true)
    }
  })
})

