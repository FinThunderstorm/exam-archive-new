import { test as setup } from '@playwright/test'
import { authFile, testUsers } from './utils'

for (const [role, membership] of testUsers) {
  setup(`sign in as ${role} ${membership}`, async ({ page }) => {
    await page.goto('/auth/signin')
    await Promise.all([
      page.waitForResponse(r => r.url().includes('/api/auth/callback/tkoaly')),
      page
        .getByRole('button', { name: `${role} ${membership}`, exact: true })
        .click()
    ])
    await page.context().storageState({ path: authFile(role, membership) })
  })
}
