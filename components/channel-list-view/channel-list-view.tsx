'use client'

import stylex from '@stylexjs/stylex'
import { Header } from './header'
import type { ChannelPage } from '@/actions/channelActions'
import type { Channel } from '@/db/schema'
import { ChannelList } from './channel-list'
import { colors } from './tokens.stylex'
import { Stars } from './stars'

export function ChannelListView({
  initialPage,
  seed,
  countryOptions,
  languageOptions,
}: {
  initialPage: ChannelPage
  seed: string
  countryOptions: readonly Channel['country'][]
  languageOptions: readonly Channel['language'][]
}) {

  return (
    <div {...stylex.props(styles.root)}>
      <div aria-hidden="true" {...stylex.props(styles.background)} />
      <Stars />
      <div {...stylex.props(styles.content)}>
        <Header />
        <ChannelList
          initialPage={initialPage}
          seed={seed}
          countryOptions={countryOptions}
          languageOptions={languageOptions}
        />
      </div>
    </div>
  )
}

//* Styles *//
const styles = stylex.create({
  root: {
    position: 'relative',
    isolation: 'isolate',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    width: '100%',
    minHeight: '100vh',
    color: colors.ink,
    paddingBlockStart: 'clamp(24px, 4vw, 48px)',
    paddingBlockEnd: '48px',
    paddingInline: 'clamp(16px, 4vw, 64px)',
    boxSizing: 'border-box',
  },
  background: {
    position: 'fixed',
    inset: 0,
    zIndex: -1,
    pointerEvents: 'none',
    backgroundColor: colors.skyLight,
    backgroundImage:
      'linear-gradient(180deg, rgba(224, 247, 255, 0.32) 0%, rgba(255, 255, 255, 0.12) 48%, rgba(255, 247, 204, 0.3) 100%), url("/bg-light.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center 62%',
    backgroundRepeat: 'no-repeat',
    '@media (max-width: 700px)': {
      backgroundPosition: 'center center',
    },
  },
  content: {
    position: 'relative',
    zIndex: 1,
  },
})