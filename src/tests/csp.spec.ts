import { test, expect } from '@playwright/test'
import { UserMembership, UserRole } from '@lib/types'
import { setAuthentication } from './utils'

test.describe('pages run under the nonce CSP', () => {
  test.beforeEach(async ({ context }) => {
    await setAuthentication(
      context,
      UserRole.Yllapitaja,
      UserMembership.Jasen,
      'dev'
    )
  })

  for (const path of ['/', '/this-page-does-not-exist']) {
    test(`${path} has no CSP violations`, async ({ page }) => {
      const violations: string[] = []
      page.on('console', msg => {
        if (/Content Security Policy/i.test(msg.text())) {
          violations.push(msg.text())
        }
      })

      const response = await page.goto(path)
      expect(response?.headers()['content-security-policy']).toMatch(
        /script-src 'self' 'nonce-[^']+' 'strict-dynamic'/
      )
      await expect.poll(() => page.evaluate(() => 'next' in window)).toBe(true)
      expect(violations).toEqual([])
    })
  }

  test('404 page shows its content', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist')

    expect(response?.status()).toBe(404)
    await expect(page.getByText('404 - Not Found')).toBeVisible()
    await expect(page).toHaveTitle(/404/)
  })
})
