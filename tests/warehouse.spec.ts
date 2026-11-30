import { test, expect } from '@playwright/test'
import { randomUUID } from 'node:crypto'
import { login } from './helpers/auth'

test('Warehouse displays all 25 locations', async ({ page }) => {
  await login(page, 'TECHNICIAN')

  const columns = ['A', 'B', 'C', 'D', 'E']

  for (let row = 1; row <= 5; row++) {
    for (const column of columns) {
      await expect(page.getByTestId(`cell-${column}${row}`)).toBeVisible()
    }
  }

  await expect(page.getByTestId('cell-A1')).toHaveAttribute('data-status', 'transfer')
  await expect(page.getByTestId(/^cell-[A-E][1-5]$/)).toHaveCount(25)
})

test('Warehouse contains exactly 24 storage locations', async ({ page }) => {
  await login(page, 'AUDITOR')

  await expect(page.getByTestId('cell-A1')).toBeVisible()

  const storageLocations = page.locator(
    '[data-testid^="cell-"][data-status="free"],' +
    '[data-testid^="cell-"][data-status="occupied"]'
  )

  await expect(storageLocations).toHaveCount(24)
  await expect(
    page.locator('[data-testid^="cell-"][data-status="transfer"]')
  ).toHaveCount(1)
})

test('Technician can load and unload a pallet', async ({ page }) => {
  await login(page, 'TECHNICIAN')

  // Find an available storage location.
  const freeCell = page.locator('[data-testid^="cell-"][data-status="free"]').first()
  await expect(freeCell).toBeVisible()

  const testId = await freeCell.getAttribute('data-testid')
  if (!testId) {
    throw new Error('No free location found')
  }

  const location = testId.replace('cell-', '')
  const uniqueId = randomUUID()
  const palletNumber = `TEST-${uniqueId}`
  const barcode = `BC-${uniqueId}`
  const productName = 'Playwright Test Product'
  const cell = page.getByTestId(testId)

  await cell.click()
  await page.getByRole('button', {
    name: `Load into ${location}`,
    exact: true,
  }).click()

  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()

  await dialog.getByLabel(/^Pallet number\s*\*?$/).fill(palletNumber)
  await dialog.getByLabel(/^Barcode\s*\*?$/).fill(barcode)
  await dialog.getByLabel(/^Product name\s*\*?$/).fill(productName)
  await dialog.getByLabel(/^Quantity\s*\*?$/).fill('10')

  // The cell action preselects the destination.
  const loadResponsePromise = page.waitForResponse(
    response =>
      response.url().includes('/api/warehouse/load/') &&
      response.request().method() === 'POST'
  )

  await dialog.getByRole('button', {
    name: 'Load pallet',
    exact: true,
  }).click()

  const loadResponse = await loadResponsePromise
  expect(loadResponse.status()).toBe(201)

  await expect(dialog).toBeHidden()
  await expect(cell).toHaveAttribute('data-status', 'occupied')

  await cell.click()
  await expect(page.getByText(palletNumber, { exact: true })).toBeVisible()

  // Verify persistence after browser reload.
  await page.reload()
  await expect(cell).toHaveAttribute('data-status', 'occupied')

  await cell.click()
  await expect(page.getByText(palletNumber, { exact: true })).toBeVisible()

  await page.getByRole('button', {
    name: 'Unload pallet',
    exact: true,
  }).click()

  const unloadResponsePromise = page.waitForResponse(
    response =>
      response.url().includes('/api/warehouse/unload/') &&
      response.request().method() === 'POST'
  )

  await dialog.getByRole('button', {
    name: 'Confirm unload',
    exact: true,
  }).click()

  const unloadResponse = await unloadResponsePromise
  expect(unloadResponse.status()).toBe(200)
  await expect(cell).toHaveAttribute('data-status', 'free')

  await page.reload()
  await expect(cell).toHaveAttribute('data-status', 'free')
})
