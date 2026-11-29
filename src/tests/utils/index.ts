import type { BrowserContext } from '@playwright/test'
import { makeSignature, symmetricEncodeJWT } from 'better-auth/crypto'
import config from '@lib/config'
import { UserMembership, UserRole } from '@lib/types'

const MAX_AGE = 60 * 60

// Crafts the two Better Auth cookies the server would set after an OIDC login.
export const getAuthCookies = async (
  role = UserRole.Yllapitaja,
  membership = UserMembership.Jasen,
  name = `test-${role}`
) => {
  const secret = config.AUTH_SECRET
  const now = new Date()
  const expiresAt = new Date(now.getTime() + MAX_AGE * 1000)
  const token = crypto.randomUUID()
  const userId = crypto.randomUUID()
  const sessionData = await symmetricEncodeJWT(
    {
      session: {
        id: crypto.randomUUID(),
        token,
        userId,
        expiresAt,
        createdAt: now,
        updatedAt: now
      },
      user: {
        id: userId,
        name,
        email: `${userId}@users.tko-aly.fi`,
        emailVerified: true,
        createdAt: now,
        updatedAt: now,
        role,
        membership
      },
      updatedAt: now.getTime(),
      version: '1'
    },
    secret,
    'better-auth-session',
    MAX_AGE
  )
  const cookie = {
    domain: '127.0.0.1',
    path: '/',
    httpOnly: true,
    sameSite: 'Lax' as const,
    expires: -1,
    secure: false
  }
  return [
    {
      ...cookie,
      name: 'better-auth.session_token',
      value: `${token}.${await makeSignature(token, secret)}`
    },
    { ...cookie, name: 'better-auth.session_data', value: sessionData }
  ]
}

export const setAuthentication = async (
  context: BrowserContext,
  role?: UserRole,
  membership?: UserMembership,
  name?: string
) => context.addCookies(await getAuthCookies(role, membership, name))
