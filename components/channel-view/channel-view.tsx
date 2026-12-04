'use client'

import * as stylex from '@stylexjs/stylex'
import Link from 'next/link'
import type { Channel, Link as ChannelLink, Video } from '@/db/schema'
import { ChannelProfile } from './channel-profile'
import { ChannelVideoList } from '@/components/channel-videos-view/channel-video-list'
import { colors } from '@/components/channel-list-view/tokens.stylex'
import { useTranslation } from 'react-i18next'

type ChannelWithContent = Channel & {
  links: ChannelLink[]
  videos: Video[]
}

export function ChannelView({
  channel,
  emptyMessage,
  emptyMessageKey = 'channelNotFound',
  editHref,
  isSiteAdmin = false,
}: {
  channel: ChannelWithContent | undefined
  emptyMessage?: string
  emptyMessageKey?: string
  editHref?: string
  isSiteAdmin?: boolean
}) {
  const { t } = useTranslation()
  if (!channel) {
    return (
      <NoChannelFound
        message={
          emptyMessage ??
          t(
            emptyMessageKey,
            emptyMessageKey === 'invalidChannelId'
              ? 'Invalid channel ID.'
              : 'Channel not found.',
          )
        }
      />
    )
  }

  const { videos, ...channelProfile } = channel

  return (
    <main {...stylex.props(styles.root)}>
      <div aria-hidden='true' {...stylex.props(styles.background)} />
      <div {...stylex.props(styles.content)}>
        {isSiteAdmin ? (
          <nav aria-label={t('breadcrumb', 'Breadcrumb')} {...stylex.props(styles.breadcrumbNav)}>
            <Link href='/' {...stylex.props(styles.breadcrumb)}>
              {t('aura2', 'Aura')}
            </Link>
            <span aria-hidden='true' {...stylex.props(styles.breadcrumbSeparator)}>
              ·
            </span>
            <Link href='/admin' {...stylex.props(styles.breadcrumb)}>
              {t('admin', 'Admin')}
            </Link>
          </nav>
        ) : (
          <div {...stylex.props(styles.breadcrumbCenter)}>
            <Link href='/' {...stylex.props(styles.breadcrumb)}>
              {t('auraSpace', 'AURA SPACE')}
            </Link>
          </div>
        )}
        <ChannelProfile
          channel={channelProfile}
          videoCount={videos.length}
          editHref={editHref}
        />
        <ChannelVideoList
          channelId={channel.id}
          videos={videos}
          isSiteAdmin={isSiteAdmin}
        />
      </div>
    </main>
  )
}

const NoChannelFound = ({ message }: { message: string }) => {
  const { t } = useTranslation()
  return (
  <main {...stylex.props(styles.root)}>
    <div aria-hidden='true' {...stylex.props(styles.background)} />
    <div {...stylex.props(styles.content)}>
      <Link href='/' {...stylex.props(styles.breadcrumb)}>
        {t('auraSpace', 'AURA SPACE')}
      </Link>
      <p {...stylex.props(styles.notFound)}>{message}</p>
    </div>
  </main>
)
}

const styles = stylex.create({
  root: {
    position: 'relative',
    isolation: 'isolate',
    minHeight: '100vh',
    width: '100%',
    backgroundColor: colors.skyLight,
    color: colors.ink,
    fontFamily: 'Arial, Helvetica, sans-serif',
  },
  background: {
    position: 'fixed',
    inset: 0,
    zIndex: -1,
    pointerEvents: 'none',
    backgroundColor: colors.skyLight,
    backgroundImage: "url('/channel-view-bg.jpg')",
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
    width: '100%',
    maxWidth: '1480px',
    marginInline: 'auto',
    paddingInline: 'clamp(16px, 3.2vw, 48px)',
    paddingBlockEnd: '64px',
  },
  breadcrumbNav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginBlock: '8px',
  },
  breadcrumbSeparator: {
    display: 'inline-flex',
    alignItems: 'center',
    color: colors.warmBronze,
    fontSize: '14px',
    fontWeight: 700,
    lineHeight: 1,
  },
  breadcrumbCenter: {
    display: 'flex',
    justifyContent: 'center',
    marginBlock: '4px',
  },
  breadcrumb: {
    display: 'inline-block',
    lineHeight: 1,
    paddingBottom: '1px',
    marginBlock: '8px',
    textAlign: 'center',
    backgroundImage: 'linear-gradient(currentColor, currentColor)',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: '50% 100%',
    backgroundSize: '0% 2px',
    transitionProperty: 'color, background-size',
    transitionDuration: {
      default: '180ms',
      '@media (prefers-reduced-motion: reduce)': '0ms',
    },
    transitionTimingFunction: 'ease-out',
    color: colors.warmBronze,
    fontSize: '14px',
    fontWeight: 700,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    ':hover': {
      color: colors.darkPink,
      backgroundSize: '100% 2px',
    },
    ':focus-visible': {
      outline: '2px solid',
      outlineColor: colors.gold,
      outlineOffset: '3px',
    },
  },
  notFound: {
    padding: '48px 24px',
    color: colors.darkPink,
    textAlign: 'center',
    fontSize: '18px',
  },
})
