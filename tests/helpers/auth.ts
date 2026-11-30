import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'

export type Role = 'ADMIN' | 'AUDITOR' | 'TECHNICIAN'

export function getCredentials(role: Role) {
  const username = process.env[`EVAL_${role}_USERNAME`]
  const password = process.env[`EVAL_${role}_PASSWORD`]

  if (!username || !password) {
    throw new Error(`Missing credentials for ${role}`)
  }

  return { username, password }
}

export async function login(page: Page, role: Role) {
  const { username, password } = getCredentials(role)

  await page.goto('/login')

  await page.getByLabel(/^Username\s*\*?$/).fill(username)

  await page.getByLabel(/^Password\s*\*?$/).fill(password)

  await page.getByRole('button', {
    name: 'Sign in',
    exact: true,
  }).click()

  await expect(page).toHaveURL(/\/warehouse\/?$/)
}
