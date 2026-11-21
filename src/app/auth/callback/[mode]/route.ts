import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const LogoutParams = z.object({ mode: z.literal('out') })

export const GET = async (
  req: Request,
  { params }: RouteContext<'/auth/callback/[mode]'>
) => {
  if (LogoutParams.safeParse(await params).success) {
    return new Response(null, {
      status: 302,
      headers: { Location: 'https://tko-aly.fi' }
    })
  }

  redirect('/')
}
