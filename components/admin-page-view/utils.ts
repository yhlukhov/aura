import type { NewChannel } from '@/db/schema'

export const countries = [
  'Australia',
  'Canada',
  'Denmark',
  'Germany',
  'India',
  'Indonesia',
  'Norway',
  'Russia',
  'Spain',
  'Turkey',
  'Ukraine',
  'United Kingdom',
  'United States',
] satisfies NewChannel['country'][]
