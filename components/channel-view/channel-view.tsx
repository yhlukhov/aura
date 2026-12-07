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
  const { t, i18n } = useTranslation()
  const isEnglish = i18n.resolvedLanguage?.split('-')[0] === 'en'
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
          <nav
            aria-label={t('breadcrumb', 'Breadcrumb')}
            {...stylex.props(styles.breadcrumbNav)}
          >
            <Link
              href='/'
              {...stylex.props(
                styles.breadcrumb,
                isEnglish && styles.breadcrumbEnglish,
                styles.breadcrumbLink,
              )}
            >
              {t('aura2', 'Aura')}
            </Link>
            <span
              aria-hidden='true'
              {...stylex.props(
                styles.breadcrumb,
                isEnglish && styles.breadcrumbEnglish,
                styles.breadcrumbSeparator,
              )}
            >
              -
            </span>
            <Link
              href='/admin'
              {...stylex.props(
                styles.breadcrumb,
                isEnglish && styles.breadcrumbEnglish,
                styles.breadcrumbLink,
              )}
            >
              {t('admin', 'Admin')}
            </Link>
          </nav>
        ) : (
          <div {...stylex.props(styles.breadcrumbCenter)}>
            <Link
              href='/'
              {...stylex.props(
                styles.breadcrumb,
                isEnglish && styles.breadcrumbEnglish,
                styles.breadcrumbLink,
              )}
            >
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
  const { t, i18n } = useTranslation()
  const isEnglish = i18n.resolvedLanguage?.split('-')[0] === 'en'
  return (
    <main {...stylex.props(styles.root)}>
      <div aria-hidden='true' {...stylex.props(styles.background)} />
      <div {...stylex.props(styles.content)}>
        <Link
          href='/'
          {...stylex.props(
            styles.breadcrumb,
            isEnglish && styles.breadcrumbEnglish,
            styles.breadcrumbLink,
          )}
        >
          {t('auraSpace', 'AURA SPACE')}
        </Link>
        <p {...stylex.props(styles.notFound)}>{message}</p>
      </div>
    </main>
  )
}

const goldShimmer = stylex.keyframes({
  '0%': { backgroundPosition: '100% 50%, 50% 100%' },
  '85.714%': { backgroundPosition: '0% 50%, 50% 100%' },
  '100%': { backgroundPosition: '0% 50%, 50% 100%' },
})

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
  },
  breadcrumbCenter: {
    display: 'flex',
    justifyContent: 'center',
    marginBlock: '4px',
  },
  breadcrumb: {
    display: 'inline-block',
    marginBlockStart: '8px',
    marginBlockEnd: '18px',
    textAlign: 'center',
    fontSize: 'clamp(14px, 2vw, 28px)',
    fontFamily: 'var(--font-spiritual-display), serif',
    fontWeight: 600,
    letterSpacing: '-0.025em',
    lineHeight: 1.05,
    textTransform: 'uppercase',
    backgroundImage:
      'linear-gradient(100deg, #b45309 0%, #d97706 22%, #fbbf24 42%, #fff7cc 50%, #fbbf24 58%, #d97706 78%, #b45309 100%), linear-gradient(rgba(217, 119, 6, 0.6), rgba(217, 119, 6, 0.6))',
    backgroundRepeat: 'no-repeat, no-repeat',
    backgroundPosition: '100% 50%, 50% 100%',
    backgroundSize: '220% 100%, 0% 2px',
    backgroundClip: 'text, border-box',
    WebkitBackgroundClip: 'text, border-box',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',
    filter:
      'drop-shadow(0 2px 0 rgba(255, 255, 255, 0.75)) drop-shadow(0 0 14px rgba(251, 191, 36, 0.55))',
    animationName: goldShimmer,
    animationDuration: '7s',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    '@media (prefers-reduced-motion: reduce)': {
      animationName: 'none',
    },
    ':hover': {
      filter:
        'drop-shadow(0 2px 0 rgba(255, 255, 255, 0.75)) drop-shadow(0 0 18px rgba(251, 191, 36, 0.72))',
    },
    ':focus-visible': {
      outline: '2px solid',
      outlineColor: colors.gold,
      outlineOffset: '3px',
    },
  },
  breadcrumbLink: {
    transitionProperty: 'background-size',
    transitionDuration: '300ms',
    transitionTimingFunction: 'ease-out',
    '@media (prefers-reduced-motion: reduce)': {
      transitionDuration: '0ms',
    },
    ':hover': {
      backgroundSize: '220% 100%, 100% 2px',
    },
  },
  breadcrumbEnglish: {
    fontFamily: 'var(--font-petrona-light), serif',
    fontWeight: 300,
  },
  notFound: {
    padding: '48px 24px',
    color: colors.darkPink,
    textAlign: 'center',
    fontSize: '18px',
  },
})
