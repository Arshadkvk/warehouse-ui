import { test, expect } from '@playwright/test'
import { login, getCredentials } from './helpers/auth'

test('Admin can access user management and analytics', async ({ page }) => {
  await login(page, 'ADMIN')

  await page.goto('/users')

  await expect(
    page.getByRole('heading', {
      name: 'User management',
      exact: true,
    })
  ).toBeVisible()

  await page.goto('/dashboard')

  await expect(
    page.getByRole('heading', {
      name: 'Warehouse analytics',
      exact: true,
    })
  ).toBeVisible()
})

test('Auditor can access analytics but cannot manage users', async ({ page }) => {
  await login(page, 'AUDITOR')

  await page.goto('/dashboard')

  await expect(
    page.getByRole('heading', {
      name: 'Warehouse analytics',
      exact: true,
    })
  ).toBeVisible()

  await page.goto('/users')
  await expect(page).toHaveURL(/\/warehouse\/?$/)
})

test('Technician cannot access analytics or user management', async ({ page }) => {
  await login(page, 'TECHNICIAN')

  await page.goto('/dashboard')
  await expect(page).toHaveURL(/\/warehouse\/?$/)

  await page.goto('/users')
  await expect(page).toHaveURL(/\/warehouse\/?$/)
})

test('Auditor cannot see load pallet button', async ({ page }) => {
  await login(page, 'AUDITOR')

  await expect(page.getByTestId('cell-A1')).toBeVisible()

  await expect(
    page.getByRole('button', {
      name: 'Load pallet',
      exact: true,
    })
  ).toHaveCount(0)
})

test('Backend rejects auditor stock operations', async ({ page, request }) => {
  await login(page, 'AUDITOR')

  const apiURL = (
    process.env.API_BASE_URL ||
    'http://127.0.0.1:8000'
  ).replace(/\/$/, '')

  const loginResponse = await request.post(
    `${apiURL}/api/auth/login/`,
    {
      data: getCredentials('AUDITOR'),
    }
  )

  expect(loginResponse.status()).toBe(200)

  const { access } = await loginResponse.json()

  const response = await request.post(
    `${apiURL}/api/warehouse/load/`,
    {
      headers: {
        Authorization: `Bearer ${access}`,
      },

      data: {
        pallet_number: 'FORBIDDEN-TEST',
        barcode: 'FORBIDDEN-BARCODE',
        product_name: 'Permission Test',
        quantity: 1,
        destination: 'B2',
      },
    }
  )

  expect(response.status()).toBe(403)
})
