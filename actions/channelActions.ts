import { db } from '@/db'
import { asc, eq, getTableColumns, sql } from 'drizzle-orm'
import {
  buildChannelConditions,
  parseChannelCountryFilter,
  parseChannelLanguageFilter,
  validateChannelOrderingSeed,
  validateChannelPaginationCursor,
  type ChannelCursor,
} from '@/actions/utils'
import {
  channels,
  channelLikes,
  NewChannel,
  links,
  videos,
  type Channel,
  type NewLink,
  type NewVideo,
} from '@/db/schema'

const CHANNEL_PAGE_SIZE = 12

export interface ChannelPage {
  channels: Channel[]
  nextCursor: ChannelCursor | null
  hasMore: boolean
}

export interface ChannelPageRequest {
  seed: string
  language: string
  country: string
  cursor: ChannelCursor | null
}

export function getAllChannels() {
  return db.select().from(channels).orderBy(asc(channels.id))
}

export async function getChannels({
  seed,
  language: languageFilter,
  country: countryFilter,
  cursor,
}: ChannelPageRequest): Promise<ChannelPage> {
  validateChannelOrderingSeed(seed)
  const language = parseChannelLanguageFilter(languageFilter)
  const country = parseChannelCountryFilter(countryFilter)
  validateChannelPaginationCursor(cursor)

  const sortExpression = sql<string>`md5(${seed} || ':' || ${channels.id}::text)`
  const conditions = buildChannelConditions({
    language,
    country,
    cursor,
    sortExpression,
  })

  const rows = await db
    .select({ ...getTableColumns(channels), sortKey: sortExpression })
    .from(channels)
    .where(conditions)
    .orderBy(asc(sortExpression), asc(channels.id))
    .limit(CHANNEL_PAGE_SIZE + 1)

  const hasMore = rows.length > CHANNEL_PAGE_SIZE
  const pageRows = rows.slice(0, CHANNEL_PAGE_SIZE)
  const lastRow = pageRows.at(-1)

  return {
    channels: pageRows.map(({ sortKey: _sortKey, ...channel }) => channel),
    nextCursor:
      hasMore && lastRow ? { sortKey: lastRow.sortKey, id: lastRow.id } : null,
    hasMore,
  }
}

export function getChannel(id: number) {
  return db.query.channels.findFirst({
    where: eq(channels.id, id),
    with: {
      links: true,
      videos: {
        orderBy: (videos, { desc }) => [desc(videos.createdAt)],
      },
    },
  })
}

export function createChannel(channel: NewChannel) {
  return db
    .insert(channels)
    .values({
      ...channel,
    })
    .returning({ id: channels.id })
}

export function updateChannel(id: number, channel: NewChannel) {
  return db
    .update(channels)
    .set({
      ...channel,
    })
    .where(eq(channels.id, id))
}

export async function toggleChannelLike(channelId: number, visitorId: string) {
  const result = await db.execute<{ likes: number; isLiked: boolean }>(sql`
    WITH toggled_like AS (
      INSERT INTO ${channelLikes} (channel_id, visitor_id, liked)
      VALUES (${channelId}, ${visitorId}, true)
      ON CONFLICT (channel_id, visitor_id)
      DO UPDATE SET liked = NOT ${channelLikes.liked}
      RETURNING liked
    ),
    updated_channel AS (
      UPDATE ${channels}
      SET likes = GREATEST(
        ${channels.likes} + CASE WHEN toggled_like.liked THEN 1 ELSE -1 END,
        0
      )
      FROM toggled_like
      WHERE ${channels.id} = ${channelId}
      RETURNING likes
    )
    SELECT
      updated_channel.likes AS likes,
      toggled_like.liked AS "isLiked"
    FROM toggled_like
    CROSS JOIN updated_channel
  `)

  return result.rows[0]
}

export function addVideoToChannel(video: NewVideo) {
  return db.insert(videos).values({ ...video })
}

export function addLinkToChannel(channelId: number, link: NewLink) {
  return db.insert(links).values({ ...link, channelId })
}
