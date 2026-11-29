import { headers } from 'next/headers'
import { auth } from '@services/tkoUserService'

export const dynamic = 'force-dynamic'

export const POST = async () => {
  const { headers: authHeaders } = await auth.api.signOut({
    headers: await headers(),
    returnHeaders: true
  })

  authHeaders.set('Location', '/auth/callback/out')
  return new Response(null, { status: 302, headers: authHeaders })
}
