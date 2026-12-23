import {
  pgTable,
  pgEnum,
  serial,
  text,
  timestamp,
  integer,
  boolean,
  varchar,
  primaryKey,
} from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

export const priceEnum = pgEnum('channel_price', ['free', 'membership', 'donation'])
export const languageEnum = pgEnum('channel_language', [
  'silent',
  'english',
  'russian',
  'ukrainian',
])
export const countryEnum = pgEnum('channel_country', [
  'Australia',
  'Canada',
  'Denmark',
  'Germany',
  'India',
  'Indonesia',
  'Ireland',
  'Norway',
  'Russia',
  'Spain',
  'Turkey',
  'Ukraine',
  'United Kingdom',
  'United States',
])

// Таблиця каналів
export const channels = pgTable('channels', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  url: varchar('url', { length: 255 }).notNull(),
  author: varchar('author', { length: 255 }).notNull(),
  description: text('description').notNull(),
  price: priceEnum('price').array().default(['free']),
  atAddress: varchar('at_address', { length: 255 }).notNull(),
  imageUrl: text('image_url').notNull(),
  topImageUrl: text('top_image_url').notNull(),
  country: countryEnum('country').notNull(),
  language: languageEnum('language').default('silent').notNull(),
  likes: integer('likes').notNull().default(0),
  createdAt: timestamp('created_at').notNull(),
})

export const channelLikes = pgTable(
  'channel_likes',
  {
    channelId: integer('channel_id')
      .notNull()
      .references(() => channels.id, { onDelete: 'cascade' }),
    visitorId: text('visitor_id').notNull(),
    liked: boolean('liked').notNull().default(true),
  },
  (table) => [primaryKey({ columns: [table.channelId, table.visitorId] })],
)

// Таблиця лінків
export const links = pgTable('links', {
  id: serial('id').primaryKey(),
  channelId: integer('channel_id').references(() => channels.id, {
    onDelete: 'cascade',
  }),
  name: varchar('name', { length: 255 }).notNull(),
  url: varchar('url', { length: 255 }).notNull(),
  imageUrl: text('image-url').notNull(),
})

// Таблиця ForYou
export const videos = pgTable('videos', {
  id: serial('id').primaryKey(),
  channelId: integer('channel_id').references(() => channels.id, {
    onDelete: 'cascade'
  }),
  url: varchar('url', { length: 255 }).notNull(),
  title: text('title').notNull(),
  duration: integer().notNull(),
  createdAt: timestamp('created_at').notNull(),
})

// Опис реляцій
export const channelsRelations = relations(channels, ({ many }) => ({
  links: many(links),
  videos: many(videos)
}))

export const linksRelations = relations(links, ({ one }) => ({
  channel: one(channels, {
    fields: [links.channelId],
    references: [channels.id],
  }),
}))

export const videosRelations = relations(videos, ({one}) => ({
  channel: one(channels, {
    fields: [videos.channelId],
    references: [channels.id]
  })
}))

// INFER TYPES
export type Channel = typeof channels.$inferSelect
export type Link = typeof links.$inferSelect
export type NewChannel = typeof channels.$inferInsert
export type NewLink = typeof links.$inferInsert
export type Video = typeof videos.$inferSelect
export type NewVideo = typeof videos.$inferInsert
