import { test, expect } from '@playwright/test'
import { randomUUID } from 'node:crypto'
import { login } from './helpers/auth'

test('Auditor receives warehouse updates within five seconds', async ({ browser, baseURL }) => {
  test.setTimeout(60000)

  const technicianContext = await browser.newContext({ baseURL })
  const auditorContext = await browser.newContext({ baseURL })

  try {
    const technicianPage = await technicianContext.newPage()
    const auditorPage = await auditorContext.newPage()

    await login(technicianPage, 'TECHNICIAN')
    await login(auditorPage, 'AUDITOR')

    const freeCell = technicianPage.locator(
      '[data-testid^="cell-"][data-status="free"]'
    ).first()

    await expect(freeCell).toBeVisible()

    const testId = await freeCell.getAttribute('data-testid')
    if (!testId) {
      throw new Error('No free location available')
    }

    const location = testId.replace('cell-', '')
    const technicianCell = technicianPage.getByTestId(testId)
    const auditorCell = auditorPage.getByTestId(testId)

    await expect(auditorCell).toHaveAttribute('data-status', 'free')
    await technicianCell.click()

    await technicianPage.getByRole('button', {
      name: `Load into ${location}`,
      exact: true,
    }).click()

    const dialog = technicianPage.getByRole('dialog')
    const uniqueId = randomUUID()

    await dialog.getByLabel(/^Pallet number\s*\*?$/).fill(`SYNC-${uniqueId}`)
    await dialog.getByLabel(/^Barcode\s*\*?$/).fill(`SYNC-BC-${uniqueId}`)
    await dialog.getByLabel(/^Product name\s*\*?$/).fill('Synchronization Test')
    await dialog.getByLabel(/^Quantity\s*\*?$/).fill('5')

    // Keep the auditor page active during polling.
    await auditorPage.bringToFront()

    const responsePromise = technicianPage.waitForResponse(
      response =>
        response.url().includes('/api/warehouse/load/') &&
        response.request().method() === 'POST'
    )

    await dialog.getByRole('button', {
      name: 'Load pallet',
      exact: true,
    }).click()

    const response = await responsePromise
    expect(response.status()).toBe(201)

    try {
      // Verify the auditor receives the update without reloading.
      await expect(auditorCell).toHaveAttribute('data-status', 'occupied', {
        timeout: 5000,
      })
    } finally {
      await expect(technicianCell).toHaveAttribute('data-status', 'occupied')
      await technicianCell.click()

      await technicianPage.getByRole('button', {
        name: 'Unload pallet',
        exact: true,
      }).click()

      const unloadPromise = technicianPage.waitForResponse(
        response =>
          response.url().includes('/api/warehouse/unload/') &&
          response.request().method() === 'POST'
      )

      await dialog.getByRole('button', {
        name: 'Confirm unload',
        exact: true,
      }).click()

      const unloadResponse = await unloadPromise
      expect(unloadResponse.status()).toBe(200)
    }

    await expect(auditorCell).toHaveAttribute('data-status', 'free', {
      timeout: 5000,
    })
  } finally {
    await Promise.all([technicianContext.close(), auditorContext.close()])
  }
})
