import { test, expect } from '@playwright/test'
import { login, getCredentials } from './helpers/auth'

test('Admin can login successfully', async ({ page }) => {
  await login(page, 'ADMIN')
  await expect(page.getByTestId('cell-A1')).toBeVisible()
})

test('Auditor can login successfully', async ({ page }) => {
  await login(page, 'AUDITOR')
  await expect(page.getByTestId('cell-A1')).toBeVisible()
})

test('Technician can login successfully', async ({ page }) => {
  await login(page, 'TECHNICIAN')
  await expect(page.getByTestId('cell-A1')).toBeVisible()
})

test('Invalid password is rejected', async ({ page }) => {
  const { username, password } = getCredentials('ADMIN')

  await page.goto('/login')

  await page.getByLabel(/^Username\s*\*?$/).fill(username)

  await page.getByLabel(/^Password\s*\*?$/).fill(password + '-invalid')

  await page.getByRole('button', {
    name: 'Sign in',
    exact: true,
  }).click()

  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page).toHaveURL(/\/login\/?$/)
})

test('Unauthenticated user is redirected to login', async ({ page }) => {
  await page.goto('/warehouse')
  await expect(page).toHaveURL(/\/login\/?$/)
})

test('User can logout successfully', async ({ page }) => {
  await login(page, 'ADMIN')

  await page.getByRole('button', {
    name: 'Sign out',
    exact: true,
  }).click()

  await expect(page).toHaveURL(/\/login\/?$/)

  await page.goto('/warehouse')
  await expect(page).toHaveURL(/\/login\/?$/)
})
