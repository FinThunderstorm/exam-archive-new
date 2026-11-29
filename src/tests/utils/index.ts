import { readFile } from 'node:fs/promises'
import type { BrowserContext } from '@playwright/test'
import { UserMembership, UserRole } from '@lib/types'

export const testUsers = [
  [UserRole.Yllapitaja, UserMembership.Jasen],
  [UserRole.Virkailija, UserMembership.Jasen],
  [UserRole.Jasenvirkailija, UserMembership.Jasen],
  [UserRole.Tenttiarkistovirkailija, UserMembership.Jasen],
  [UserRole.Kayttaja, UserMembership.Jasen],
  [UserRole.Kayttaja, UserMembership.EiJasen]
] as const

export const authFile = (
  role = UserRole.Yllapitaja,
  membership = UserMembership.Jasen
) => `test-results/.auth/${role}-${membership}.json`

export const getAuthCookies = async (
  role?: UserRole,
  membership?: UserMembership
) => {
  const state = JSON.parse(await readFile(authFile(role, membership), 'utf8'))
  return state.cookies as Parameters<BrowserContext['addCookies']>[0]
}

export const setAuthentication = async (
  context: BrowserContext,
  role?: UserRole,
  membership?: UserMembership
) => context.addCookies(await getAuthCookies(role, membership))
