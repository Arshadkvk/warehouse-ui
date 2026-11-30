import { test, expect } from '@playwright/test'
import type { Shuttle } from '../src/types/warehouse'
import { login } from './helpers/auth'
import type { Role } from './helpers/auth'

const roles: Role[] = ['ADMIN', 'AUDITOR', 'TECHNICIAN']
const statusLabels = { IDLE: 'Idle', BUSY: 'Busy', OFFLINE: 'Offline' }

for (const role of roles) {
  test(`${role} can view shuttle monitoring`, async ({ page }) => {
    await login(page, role)

    const responsePromise = page.waitForResponse(
      response =>
        response.url().includes('/api/warehouse/shuttles/') &&
        response.request().method() === 'GET' &&
        response.status() === 200
    )

    await page.goto('/shuttle')

    const response = await responsePromise
    const shuttles: Shuttle[] = await response.json()
    expect(shuttles.length).toBeGreaterThan(0)

    const table = page.getByRole('table', { name: 'Shuttles', exact: true })
    for (const shuttle of shuttles) {
      const identifier = table.getByRole('rowheader', {
        name: shuttle.identifier,
        exact: true,
      })
      const row = table.getByRole('row').filter({
        has: page.getByRole('rowheader', { name: shuttle.identifier, exact: true }),
      })

      await expect(identifier).toBeVisible()
      await expect(row.getByText(statusLabels[shuttle.status], { exact: true })).toBeVisible()
      await expect(row.getByText(`${shuttle.battery_percentage}%`, { exact: true })).toBeVisible()

      expect(shuttle.battery_percentage).toBeGreaterThanOrEqual(0)
      expect(shuttle.battery_percentage).toBeLessThanOrEqual(100)
    }
  })
}
