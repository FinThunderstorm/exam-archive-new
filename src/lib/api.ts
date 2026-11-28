import { NextResponse } from 'next/server'
import { z } from 'zod'

const badRequest = (error: string) =>
  NextResponse.json({ error }, { status: 400 })

export const parseBody = async <T extends z.ZodType>(
  req: Request,
  schema: T
) => {
  const body = await req.json().catch(() => undefined)
  if (body === undefined) {
    return { error: badRequest('Invalid JSON') }
  }
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return { error: badRequest(z.prettifyError(parsed.error)) }
  }
  return { data: parsed.data }
}
