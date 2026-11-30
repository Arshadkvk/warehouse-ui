import { test, expect } from '@playwright/test'
import type { BrowserContext } from '@playwright/test'
import { randomUUID } from 'node:crypto'
import { login } from './helpers/auth'

test('Admin can create a technician account', async ({ page, browser, baseURL }) => {
  test.setTimeout(60000)

  await login(page, 'ADMIN')
  await page.goto('/users')

  const uniqueId = randomUUID().slice(0, 12)
  const username = `test_user_${uniqueId}`
  const email = `${username}@example.com`
  const password = `Test!${randomUUID()}`

  await page.getByRole('button', { name: 'Add user', exact: true }).click()

  const dialog = page.getByRole('dialog')
  await dialog.getByLabel(/^Username\s*\*?$/).fill(username)
  await dialog.getByLabel(/^Email\s*\*?$/).fill(email)
  await dialog.getByLabel(/^Password\s*\*?$/).fill(password)
  await dialog.getByLabel(/^Confirm password\s*\*?$/).fill(password)

  // Technician is the default role.
  const responsePromise = page.waitForResponse(
    response =>
      response.url().includes('/api/users/') &&
      response.request().method() === 'POST'
  )

  await dialog.getByRole('button', { name: 'Create user', exact: true }).click()

  const response = await responsePromise
  expect(response.status()).toBe(201)

  const search = page.getByLabel('Search users')
  const userRow = page.getByRole('row').filter({
    has: page.getByText(username, { exact: true }),
  })
  let userContext: BrowserContext | undefined

  try {
    await expect(dialog).toBeHidden()
    await search.fill(username)
    await expect(userRow).toBeVisible()

    userContext = await browser.newContext({ baseURL })
    const userPage = await userContext.newPage()

    await userPage.goto('/login')
    await userPage.getByLabel(/^Username\s*\*?$/).fill(username)
    await userPage.getByLabel(/^Password\s*\*?$/).fill(password)
    await userPage.getByRole('button', { name: 'Sign in', exact: true }).click()

    await expect(userPage).toHaveURL(/\/warehouse\/?$/)
    await expect(userPage.getByTestId('cell-A1')).toBeVisible()

    await userPage.goto('/users')
    await expect(userPage).toHaveURL(/\/warehouse\/?$/)
  } finally {
    await userContext?.close()

    // Disable the generated test account.
    await search.fill(username)
    await userRow.getByRole('button', { name: 'Edit', exact: true }).click()

    const editDialog = page.getByRole('dialog')
    await editDialog.getByLabel('Account active').uncheck()
    await editDialog.getByRole('button', { name: 'Save changes', exact: true }).click()

    await expect(editDialog).toBeHidden()
    await expect(userRow.getByText('Disabled', { exact: true })).toBeVisible()
  }
})
