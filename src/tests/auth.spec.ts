import { expect, test } from '@playwright/test'
import { UserMembership, UserRole } from '@lib/types'
import { getAuthCookies } from './utils'

test('session user cannot change their own role', async ({ request }) => {
  const cookies = await getAuthCookies(UserRole.Kayttaja, UserMembership.Jasen)
  const response = await request.post('/api/auth/update-user', {
    headers: {
      Cookie: cookies.map(c => `${c.name}=${c.value}`).join('; ')
    },
    data: { role: UserRole.Yllapitaja }
  })

  expect(response.status()).toBe(404)
})
