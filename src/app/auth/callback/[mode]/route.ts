import { redirect } from 'next/navigation'

export const GET = async (
  _req: Request,
  { params }: RouteContext<'/auth/callback/[mode]'>
) => {
  if ((await params).mode === 'out') {
    return new Response(null, {
      status: 302,
      headers: { Location: 'https://tko-aly.fi' }
    })
  }

  redirect('/')
}
