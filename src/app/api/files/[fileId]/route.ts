import { FileIdParams } from '@lib/types'
import { findFileById } from '@services/archive'
import { validateRights } from '@services/tkoUserService'
import { NextResponse } from 'next/server'

export const GET = async (
  req: Request,
  {
    params
  }: RouteContext<'/api/files/[fileId]'>
) => {
  try {
    const isRights = await validateRights('access')
    if (!isRights) {
      return NextResponse.json(
        { error: '401 Unauthorized' },
        {
          status: 401
        }
      )
    }

    const parsedParams = FileIdParams.safeParse(await params)
    if (!parsedParams.success) {
      return NextResponse.json({ error: '404 Not found' }, { status: 404 })
    }
    const { fileId } = parsedParams.data

    const file = await findFileById(fileId)
    if (!file) {
      return NextResponse.json({ error: '404 Not found' }, { status: 404 })
    }
    return NextResponse.json(file)
  } catch (e) {
    console.error('Error while getting file', e)
    return NextResponse.json(
      { error: '500 Internal Server Error' },
      {
        status: 500
      }
    )
  }
}
