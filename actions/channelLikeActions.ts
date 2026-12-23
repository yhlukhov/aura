'use server'

import { toggleChannelLike } from '@/actions/channelActions'
import { revalidateChannelPaths } from '@/actions/utils'

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export async function toggleChannelLikeAction(
  channelId: number,
  visitorId: string,
) {
  if (!Number.isSafeInteger(channelId) || channelId < 1) {
    throw new Error('Invalid channel ID.')
  }
  if (!UUID_PATTERN.test(visitorId)) {
    throw new Error('Invalid visitor ID.')
  }

  const result = await toggleChannelLike(channelId, visitorId)
  if (!result) {
    throw new Error('Channel not found.')
  }

  revalidateChannelPaths(channelId)
  return result
}
