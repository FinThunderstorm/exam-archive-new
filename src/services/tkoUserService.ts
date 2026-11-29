import { UserRole, UserMembership, type AccessRight } from '@lib/types'
import { betterAuth } from 'better-auth'
import { genericOAuth } from 'better-auth/plugins'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import config from '@lib/config'

const SESSION_MAX_AGE = 7 * 24 * 60 * 60

export const auth = betterAuth({
  baseURL: `${config.AUTH_URL}/api/auth`,
  secret: config.AUTH_SECRET,
  disabledPaths: ['/update-user'],
  session: {
    expiresIn: SESSION_MAX_AGE,
    cookieCache: {
      enabled: true,
      maxAge: SESSION_MAX_AGE,
      strategy: 'jwe',
      refreshCache: true
    }
  },
  account: { storeStateStrategy: 'cookie', storeAccountCookie: true },
  user: {
    additionalFields: {
      // No `input: false`: better-auth would then drop them from the provider
      // profile too. Clients can't set them: /update-user is disabled, no email sign-up.
      role: { type: 'string' },
      membership: { type: 'string' }
    }
  },
  plugins: [
    genericOAuth({
      config: [
        {
          providerId: 'tkoaly',
          discoveryUrl: `${config.USER_SERVICE_URL}/.well-known/openid-configuration`,
          clientId: config.USER_SERVICE_SERVICE_ID,
          clientSecret: config.USER_SERVICE_SECRET,
          scopes: ['openid', 'role', 'profile', 'membership'],
          // User-service does not echo the OIDC nonce.
          disableIdTokenNonceBinding: true,
          requireIdTokenVerification: true,
          overrideUserInfo: true,
          getUserInfo: async tokens => {
            if (!tokens.idToken) return null
            const claims = JSON.parse(
              Buffer.from(tokens.idToken.split('.')[1], 'base64url').toString()
            )
            return {
              ...claims,
              id: String(claims.sub),
              email: `${claims.sub}@users.tko-aly.fi`,
              emailVerified: true,
              name: String(claims.nickname)
            }
          },
          mapProfileToUser: profile => ({
            role: String(profile.role),
            membership: String(profile.membership)
          })
        }
      ]
    })
  ]
})

export const isActiveMember = (membership: UserMembership) =>
  [
    UserMembership.Jasen,
    UserMembership.Kannatusjasen,
    UserMembership.Kunniajasen,
    UserMembership.Ulkojasen
  ].includes(membership)

export const roleRights: {
  [role in UserRole]: { [right in AccessRight]: boolean }
} = {
  [UserRole.Kayttaja]: {
    access: true,
    upload: true,
    remove: false,
    rename: false
  },
  [UserRole.Tenttiarkistovirkailija]: {
    access: true,
    upload: true,
    remove: true,
    rename: true
  },
  [UserRole.Jasenvirkailija]: {
    access: true,
    upload: true,
    remove: false,
    rename: true
  },
  [UserRole.Virkailija]: {
    access: true,
    upload: true,
    remove: false,
    rename: true
  },
  [UserRole.Yllapitaja]: {
    access: true,
    upload: true,
    remove: true,
    rename: true
  }
}

export const getSessionUser = async () => {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    if (config.APP_ENV === 'development' || config.APP_ENV === 'test') {
      return {
        id: '1',
        name: 'dev',
        role: UserRole.Yllapitaja,
        membership: UserMembership.Jasen,
        rights: roleRights[UserRole.Yllapitaja]
      }
    }
    redirect('/auth/signin')
  }

  const role = session.user.role as UserRole
  return {
    id: session.user.id,
    name: session.user.name,
    role,
    membership: session.user.membership as UserMembership,
    rights: roleRights[role]
  }
}

export const validateRights = async (...neededRights: AccessRight[]) => {
  const user = await getSessionUser()

  if (!user) {
    return false
  }
  if (!user.rights) return false
  if (!user.membership) return false
  if (!isActiveMember(user.membership)) return false

  return neededRights.every(right => user.rights[right])
}

export const validateUserRights = async (...neededRights: AccessRight[]) => {
  const isRights = await validateRights(...neededRights)

  if (!isRights) {
    redirect('/')
  }
}
