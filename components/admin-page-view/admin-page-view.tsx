'use client'

import { useState } from 'react'
import * as stylex from '@stylexjs/stylex'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { authClient } from '@/lib/auth/client'
import { colors } from '@/components/channel-list-view/tokens.stylex'
import { Channel } from '@/db/schema'
import { AdminChannelList } from './admin-channel-list'
import { useTranslation } from 'react-i18next'

type ErrorType = {
  code?: string | undefined
  message?: string | undefined
  status: number
  statusText: string
}

export function AdminPageView({ channels }: { channels: Channel[] }) {
  const { t, i18n } = useTranslation()
  const isEnglish = i18n.resolvedLanguage?.split('-')[0] === 'en'
  const router = useRouter()
  const [error, setError] = useState<ErrorType | null>(null)

  const handleSignOut = async () => {
    const { error } = await authClient.signOut({ callbackURL: '/auth/sign-in' })
    if (error) {
      setError(error)
    } else {
      router.refresh()
    }
  }

  return (
    <main {...stylex.props(styles.main)}>
      <header {...stylex.props(styles.header)}>
        <p {...stylex.props(styles.eyebrow)}>
          <Link
            href='/'
            {...stylex.props(
              styles.homeBreadcrumb,
              isEnglish && styles.homeBreadcrumbEnglish,
            )}
          >
            {t('aura3', 'AURA')}
          </Link>
        </p>
        <h1 {...stylex.props(styles.title)}>{t('adminPage', 'Admin Page')}</h1>
        <p {...stylex.props(styles.intro)}>
          {t(
            'manageYourChannelsAndKeepYourCommunity',
            'Manage your channels and keep your community connected.',
          )}
        </p>
      </header>
      <div {...stylex.props(styles.logout)}>
        <button
          type='button'
          data-admin-logout
          {...stylex.props(styles.logoutUrl)}
          onClick={handleSignOut}
        >
          {t('signOut', 'Sign Out')}
        </button>
        {error && (
          <div role='alert' {...stylex.props(styles.error)}>
            {t('failedToSignOut', 'Failed to sign out')}
          </div>
        )}
      </div>
      <AdminChannelList channels={channels} />
    </main>
  )
}

const goldShimmer = stylex.keyframes({
  '0%': { backgroundPosition: '100% 50%, 50% 100%' },
  '100%': { backgroundPosition: '0% 50%, 50% 100%' },
})

const styles = stylex.create({
  main: {
    position: 'relative',
    display: 'grid',
    alignContent: 'start',
    justifyItems: 'center',
    boxSizing: 'border-box',
    minHeight: '100vh',
    padding: 'clamp(12px, 5vw, 24px)',
    color: colors.ink,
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
  header: {
    width: 'min(100%, 760px)',
    marginInline: 'auto',
    marginBlockEnd: '28px',
    textAlign: 'center',
  },
  eyebrow: {
    marginBlockEnd: '8px',
    color: colors.warmBronze,
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.16em',
  },
  homeBreadcrumb: {
    display: 'inline-block',
    fontSize: 'clamp(14px, 2vw, 28px)',
    fontFamily: 'var(--font-spiritual-display), serif',
    fontWeight: 600,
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
    transitionProperty: 'background-size',
    transitionDuration: '300ms',
    transitionTimingFunction: 'ease-out',
    filter:
      'drop-shadow(0 2px 0 rgba(255, 255, 255, 0.75)) drop-shadow(0 0 14px rgba(251, 191, 36, 0.55))',
    animationName: goldShimmer,
    animationDuration: '6s',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    '@media (prefers-reduced-motion: reduce)': {
      animationName: 'none',
      transitionDuration: '0ms',
    },
    ':hover': {
      backgroundSize: '220% 100%, 100% 2px',
      filter:
        'drop-shadow(0 2px 0 rgba(255, 255, 255, 0.75)) drop-shadow(0 0 18px rgba(251, 191, 36, 0.72))',
    },
    ':focus-visible': {
      outline: '2px solid',
      outlineColor: colors.gold,
      outlineOffset: '3px',
    },
  },
  homeBreadcrumbEnglish: {
    fontFamily: 'var(--font-petrona-light), serif',
    fontWeight: 300,
  },
  title: {
    margin: 0,
    color: colors.darkPink,
    fontFamily: 'var(--font-spiritual-display), Georgia, serif',
    fontSize: 'clamp(32px, 6vw, 52px)',
    fontWeight: 600,
    lineHeight: 1.1,
  },
  intro: {
    color: colors.mutedPlum,
    fontFamily: 'var(--font-spiritual-classic), Georgia, serif',
    fontSize: '16px',
    lineHeight: 1.5,
  },
  logout: {
    position: 'absolute',
    top: 'clamp(16px, 3vw, 32px)',
    right: 'clamp(16px, 3vw, 32px)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '8px',
    maxWidth: 'min(320px, calc(100vw - 32px))',
  },
  logoutUrl: {
    padding: 0,
    backgroundColor: 'transparent',
    color: colors.darkPink,
    font: 'inherit',
    fontSize: '14px',
    fontWeight: 600,
    textDecoration: 'underline',
    textDecorationColor: 'rgba(129, 71, 110, 0.4)',
    textUnderlineOffset: '5px',
    cursor: 'pointer',
    transition: 'color 180ms ease, text-decoration-color 180ms ease',
    ':hover': {
      color: colors.goldDeep,
      textDecorationColor: colors.goldDeep,
    },
    ':focus-visible': {
      outline: '2px solid',
      outlineColor: colors.gold,
      outlineOffset: '3px',
      borderRadius: '2px',
    },
  },
  error: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '10px 12px',
    border: '1px solid #f1a6a0',
    borderRadius: '8px',
    backgroundColor: '#fff1f0',
    color: '#b42318',
    fontSize: '14px',
    lineHeight: 1.4,
    overflowWrap: 'anywhere',
    textAlign: 'left',
  },
})
