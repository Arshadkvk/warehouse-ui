import { test, expect } from '@playwright/test'
import { login } from './helpers/auth'

test('Auditor dashboard displays valid warehouse statistics', async ({ page }) => {
  await login(page, 'AUDITOR')

  const responsePromise = page.waitForResponse(
    response =>
      response.url().includes('/api/dashboard/') &&
      response.request().method() === 'GET' &&
      response.status() === 200
  )

  await page.goto('/dashboard')

  const response = await responsePromise
  const dashboard = await response.json()
  const summary = dashboard.summary

  expect(summary.capacity).toBe(24)
  expect(summary.occupied + summary.free).toBe(summary.capacity)
  expect(summary.utilization_percentage).toBeCloseTo(
    (summary.occupied / summary.capacity) * 100,
    1
  )
  expect(dashboard.inventory).toHaveLength(summary.occupied)

  await expect(
    page.getByRole('heading', { name: 'Warehouse analytics', exact: true })
  ).toBeVisible()
})

test('Dashboard contains seven days of occupancy history', async ({ page }) => {
  await login(page, 'AUDITOR')

  const responsePromise = page.waitForResponse(
    response =>
      response.url().includes('/api/dashboard/') &&
      response.request().method() === 'GET' &&
      response.status() === 200
  )

  await page.goto('/dashboard')

  const response = await responsePromise
  const dashboard = await response.json()

  expect(dashboard.history).toHaveLength(7)

  for (const day of dashboard.history) {
    if (day.occupied === null) {
      expect(day.free).toBeNull()
      continue
    }

    expect(day.occupied).toBeGreaterThanOrEqual(0)
    expect(day.free).toBeGreaterThanOrEqual(0)
    expect(day.occupied + day.free).toBe(dashboard.summary.capacity)
  }

  const today = dashboard.history[6]
  expect(today.occupied).toBe(dashboard.summary.occupied)
  expect(today.free).toBe(dashboard.summary.free)

  await expect(page.locator('.recharts-wrapper').first()).toBeVisible()
})
