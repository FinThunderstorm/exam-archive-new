import { toNextJsHandler } from 'better-auth/next-js'
import { auth } from '@services/tkoUserService'

export const { GET, POST } = toNextJsHandler(auth)
