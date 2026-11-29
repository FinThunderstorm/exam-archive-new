import { headers } from 'next/headers'
import { auth } from '@services/tkoUserService'

export const dynamic = 'force-dynamic'

export const GET = async () => {
  const { headers: authHeaders, response } = await auth.api.signInSocial({
    body: { provider: 'tkoaly', callbackURL: '/' },
    headers: await headers(),
    returnHeaders: true
  })

  authHeaders.set('Location', response.url ?? '/')
  return new Response(null, { status: 302, headers: authHeaders })
}
